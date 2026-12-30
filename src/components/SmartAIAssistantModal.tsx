import React, { useState, useRef } from 'react';
import {
  Sparkles,
  X,
  Music,
  ShoppingCart,
  Calculator,
  Layers,
  Paintbrush,
  Camera,
  Download,
  Plus,
  Trash2,
  Wand2,
  Image as ImageIcon,
  Palette,
  ExternalLink,
  MessageSquare,
  AlertTriangle,
  Sliders,
  Loader2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatBRL, getPixPrice } from '../utils/pricing';
import { OptimizedImage } from './OptimizedImage';

export const SmartAIAssistantModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const {
    products,
    addToCart,
    showToast,
    earnLoyaltyPoints,
    openProductDetail,
    openUnifiedAssistant,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'calculator' | 'wall_color' | '3d_material'>('calculator');

  // Tab 1: Calculator State (Live Gemini Backend)
  const [prompt, setPrompt] = useState('');
  const [loadingCalc, setLoadingCalc] = useState(false);
  const [calcError, setCalcError] = useState<string | null>(null);
  const [calculation, setCalculation] = useState<{
    query: string;
    reply: string;
    modelUsed?: string;
    thinkingProcess?: string[];
    roomEstimate?: {
      floorAreaM2: number;
      floorWithMarginM2: string;
      cementBags: string;
      mortarBags: string;
      groutKg: string;
      estimatedCostBRL: number;
    };
    paintEstimate?: {
      surfaceAreaM2: number;
      litersNeeded: string;
      cansRecommended: string;
      coats: string;
      dryingTime: string;
      estimatedCostBRL: number;
    };
    items: Array<{
      name: string;
      quantity: string;
      notes: string;
      matchedProductId?: string;
      isPromoOption?: boolean;
    }>;
  } | null>(null);

  // Tab 2: Studio Wall & Acoustic Color Simulator State
  const [wallImageBase64, setWallImageBase64] = useState<string | null>(null);
  const [selectedColorName, setSelectedColorName] = useState<string>('Preto Acústico Studio');
  const [selectedColorHex, setSelectedColorHex] = useState<string>('#0f172a');
  const [newColorNameInput, setNewColorNameInput] = useState('');
  const [newColorHexInput, setNewColorHexInput] = useState('#f59e0b');
  const [paletteColors, setPaletteColors] = useState<{ name: string; hex: string }[]>([
    { name: 'Preto Acústico Studio', hex: '#0f172a' },
    { name: 'Azul Noturno Palco', hex: '#1e3a8a' },
    { name: 'Âmbar Vintage Marshall', hex: '#d97706' },
    { name: 'Borgonha Sunburst', hex: '#991b1b' },
    { name: 'Cinza Espuma Acústica', hex: '#475569' },
    { name: 'Branco Minimalista Studio', hex: '#f8fafc' },
  ]);
  const [recolorLoading, setRecolorLoading] = useState(false);
  const [recolorResultImage, setRecolorResultImage] = useState<string | null>(null);

  // Tab 3: 3D Setup Visualizer State
  const [environmentImageBase64, setEnvironmentImageBase64] = useState<string | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<string>('Piano Digital Yamaha P-145 no Ambiente');
  const [customMaterialPrompt, setCustomMaterialPrompt] = useState<string>('');
  const [simulateLoading, setSimulateLoading] = useState(false);
  const [simulateResultImage, setSimulateResultImage] = useState<string | null>(null);

  const wallFileInputRef = useRef<HTMLInputElement>(null);
  const envFileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Handlers for Tab 1 (Real Gemini Consultant via /api/ai/assistant-chat)
  const handleCalculate = async (customQuery?: string) => {
    const queryText = (customQuery ?? prompt).trim();
    if (!queryText) {
      showToast('Descreva o setup ou projeto musical que deseja montar (ex: guitarra + amp ou home studio vocal).', 'warning');
      return;
    }

    if (customQuery) {
      setPrompt(customQuery);
    }

    setLoadingCalc(true);
    setCalcError(null);

    try {
      const res = await fetch('/api/ai/assistant-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: queryText,
          images: [],
          thinkingMode: false,
          catalogSummary: products.map((p) => ({
            id: p.id,
            name: p.name,
            categoryName: p.categoryName,
            brand: p.brand,
            unit: p.unit,
            weightValue: p.weightValue,
            price: p.price,
            salePrice: p.salePrice,
            isPromo: p.isPromo,
          })),
          orderContext: {},
          history: [],
        }),
      });

      const data = await res.json();
      setLoadingCalc(false);

      if (!res.ok || data.error) {
        const errMsg = data.error || 'Não foi possível concluir o cálculo técnico com Gemini.';
        setCalcError(errMsg);
        showToast(errMsg, 'warning');
        return;
      }

      setCalculation({
        query: queryText,
        reply: data.reply || 'Cálculo técnico concluído.',
        modelUsed: data.modelUsed,
        thinkingProcess: data.thinkingProcess,
        roomEstimate: data.roomEstimate,
        paintEstimate: data.paintEstimate,
        items: Array.isArray(data.materialsList) ? data.materialsList : [],
      });

      earnLoyaltyPoints(15, 'ia', 'Consultoria técnica no Assistente IA Unique Music');
      showToast('+15 pontos acumulados no Programa de Fidelidade Unique!', 'info');
    } catch {
      setLoadingCalc(false);
      const errMsg = 'Erro de conexão ao consultar o motor Gemini IA.';
      setCalcError(errMsg);
      showToast(errMsg, 'warning');
    }
  };

  const handleAddAllToCart = () => {
    if (!calculation) return;
    let addedCount = 0;
    const addedIds = new Set<string>();
    calculation.items.forEach((item) => {
      if (!item.matchedProductId || addedIds.has(item.matchedProductId)) return;
      const prod = products.find((p) => p.id === item.matchedProductId);
      if (prod && prod.stock > 0) {
        addToCart(prod, 1);
        addedIds.add(prod.id);
        addedCount += 1;
      }
    });
    if (addedCount > 0) {
      showToast(`${addedCount} equipamentos disponíveis adicionados ao carrinho!`, 'success');
      onClose();
    } else {
      showToast('Nenhum produto em estoque encontrado para esta recomendação.', 'warning');
    }
  };

  const handleSwitchToChatWithPhoto = () => {
    const helperMode =
      activeTab === 'wall_color'
        ? 'paint'
        : activeTab === '3d_material'
        ? 'room'
        : 'none';
    const preset = prompt.trim() || undefined;
    onClose();
    openUnifiedAssistant({ presetPrompt: preset, helperMode });
  };

  // Handlers for Tab 2 (Wall Color Recolor)
  const handleWallImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setWallImageBase64(base64);
      setRecolorResultImage(null);
    };
    reader.readAsDataURL(file);
  };

  const handleAddColorToPalette = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColorNameInput.trim()) return;
    const newColor = { name: newColorNameInput.trim(), hex: newColorHexInput };
    setPaletteColors((prev) => [...prev, newColor]);
    setSelectedColorName(newColor.name);
    setSelectedColorHex(newColor.hex);
    setNewColorNameInput('');
    showToast(`Cor "${newColor.name}" adicionada à paleta!`, 'success');
  };

  const handleDeleteColorFromPalette = (hexToRemove: string) => {
    setPaletteColors((prev) => prev.filter((c) => c.hex !== hexToRemove));
    showToast('Cor removida da paleta.', 'info');
  };

  const handleRecolorWall = async () => {
    if (!wallImageBase64) {
      showToast('Por favor, carregue uma foto da parede primeiro.', 'warning');
      return;
    }
    setRecolorLoading(true);
    try {
      const res = await fetch('/api/ai/recolor-wall', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: wallImageBase64,
          colorName: selectedColorName,
          colorHex: selectedColorHex,
        }),
      });
      const data = await res.json();
      setRecolorLoading(false);
      if (!res.ok || data.error) {
        showToast(data.error || 'Erro ao simular pintura com Gemini.', 'warning');
        return;
      }
      if (data.resultImage) {
        setRecolorResultImage(data.resultImage);
        earnLoyaltyPoints(15, 'ia', `Simulação visual de estúdio IA (${selectedColorName})`);
        showToast(`Ambiente simulado com "${selectedColorName}"! +15 pts na Fidelidade Unique.`, 'success');
      }
    } catch {
      setRecolorLoading(false);
      showToast('Erro de comunicação ao simular cor de parede.', 'warning');
    }
  };

  // Handlers for Tab 3 (3D Material Simulation)
  const handleEnvImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setEnvironmentImageBase64(base64);
      setSimulateResultImage(null);
    };
    reader.readAsDataURL(file);
  };

  const handleSimulateMaterial = async () => {
    if (!environmentImageBase64) {
      showToast('Por favor, envie uma foto do ambiente primeiro.', 'warning');
      return;
    }
    setSimulateLoading(true);
    try {
      const res = await fetch('/api/ai/simulate-material', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: environmentImageBase64,
          materialName: selectedMaterial,
          customPrompt: customMaterialPrompt,
        }),
      });
      const data = await res.json();
      setSimulateLoading(false);
      if (!res.ok || data.error) {
        showToast(data.error || 'Erro ao simular material 3D com Gemini.', 'warning');
        return;
      }
      if (data.resultImage) {
        setSimulateResultImage(data.resultImage);
        earnLoyaltyPoints(15, 'ia', `Simulação 3D de setup musical (${selectedMaterial})`);
        showToast(`Simulação 3D gerada! +15 pts acumulados na Fidelidade Unique.`, 'success');
      }
    } catch {
      setSimulateLoading(false);
      showToast('Erro de comunicação ao simular ambiente 3D.', 'warning');
    }
  };

  const handleDownloadImage = (dataUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Download da imagem iniciado!', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95">
        
        {/* Header Modal */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center shrink-0">
              <Wand2 className="w-5 h-5 text-amber-600 animate-pulse" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-base sm:text-lg text-stone-900 flex items-center gap-1.5">
                <span>Consultor Musical IA Unique Music</span>
                <span className="text-[10px] bg-amber-400 text-stone-950 font-black px-2 py-0.5 rounded-full uppercase">Gemini IA</span>
              </h3>
              <p className="text-xs text-stone-500">
                Dimensionamento de rig musical, simulação de estúdio e visualização de setup no ambiente
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSwitchToChatWithPhoto}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 text-[11px] font-bold transition-colors cursor-pointer"
              title="Continuar no Assistente Flutuante com envio de fotos"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat c/ Fotos</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-xl cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-stone-200 mt-4 pb-2 text-xs overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('calculator')}
            className={`font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'calculator'
                ? 'bg-slate-900 text-amber-400 shadow-xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Calculator className="w-4 h-4 text-amber-400" />
            <span>1. Consultor de Rig & Áudio</span>
          </button>

          <button
            onClick={() => setActiveTab('wall_color')}
            className={`font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'wall_color'
                ? 'bg-slate-900 text-amber-400 shadow-xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Paintbrush className="w-4 h-4 text-amber-400" />
            <span>2. Cores & Acústica do Estúdio</span>
          </button>

          <button
            onClick={() => setActiveTab('3d_material')}
            className={`font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === '3d_material'
                ? 'bg-slate-900 text-amber-400 shadow-xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Layers className="w-4 h-4 text-amber-400" />
            <span>3. Visualizador 3D de Setup</span>
          </button>
        </div>

        {/* TAB 1: CALCULATOR */}
        {activeTab === 'calculator' && (
          <div className="mt-4 space-y-4">
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ex: Setup guitarra Fender + amp Marshall, home studio vocal ou som para igreja de 120 lugares..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCalculate()}
                  className="flex-1 px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-amber-600 focus:bg-white"
                />
                <button
                  onClick={() => handleCalculate()}
                  disabled={loadingCalc}
                  className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-stone-950 rounded-xl text-xs font-black flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  <Sparkles className="w-4 h-4 text-stone-950" />
                  <span>{loadingCalc ? 'Consultando...' : 'Dimensionar'}</span>
                </button>
              </div>

              {/* Quick Suggestions Chips */}
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <span className="text-stone-400 self-center font-medium">Sugestões rápidas:</span>
                <button
                  type="button"
                  onClick={() => handleCalculate('Monte um setup completo de guitarra elétrica com amplificador e acessórios para palco')}
                  className="px-2.5 py-1 bg-stone-100 hover:bg-amber-50 text-stone-700 hover:text-amber-900 rounded-full cursor-pointer font-medium"
                >
                  Guitar Rig & Amp
                </button>
                <button
                  type="button"
                  onClick={() => handleCalculate('Monte um kit home studio vocal com interface Focusrite, microfone condensador, fone e monitores')}
                  className="px-2.5 py-1 bg-stone-100 hover:bg-amber-50 text-stone-700 hover:text-amber-900 rounded-full cursor-pointer font-medium"
                >
                  Home Studio Vocal
                </button>
                <button
                  type="button"
                  onClick={() => handleCalculate('Dimensione sistema de som PA com caixas ativas JBL, mesa e microfones Shure para igreja de 120 pessoas')}
                  className="px-2.5 py-1 bg-stone-100 hover:bg-amber-50 text-stone-700 hover:text-amber-900 rounded-full cursor-pointer font-medium"
                >
                  Som PA Igrejas
                </button>
                <button
                  type="button"
                  onClick={() => handleCalculate('Recomende bateria acústica completa com kit de pratos Zildjian e baquetas')}
                  className="px-2.5 py-1 bg-stone-100 hover:bg-amber-50 text-stone-700 hover:text-amber-900 rounded-full cursor-pointer font-medium"
                >
                  Bateria & Pratos Pro
                </button>
              </div>
            </div>

            {loadingCalc && (
              <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col items-center justify-center text-center space-y-2">
                <Loader2 className="w-6 h-6 text-amber-600 animate-spin" />
                <p className="text-xs font-bold text-slate-900">
                  Consultando Gemini IA e cruzando estoque real da Unique Music...
                </p>
                <p className="text-[11px] text-slate-500">
                  Selecionando instrumentos compatíveis e preços atualizados com 5% OFF no Pix.
                </p>
              </div>
            )}

            {calcError && !loadingCalc && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start justify-between gap-3">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Não foi possível consultar a IA agora</p>
                    <p className="text-[11px] text-amber-900 mt-0.5">{calcError}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSwitchToChatWithPhoto}
                  className="px-3 py-1.5 bg-slate-900 text-amber-400 rounded-lg font-bold text-[11px] shrink-0 cursor-pointer"
                >
                  Abrir Chat IA
                </button>
              </div>
            )}

            {/* Calculation Result Card */}
            {calculation && !loadingCalc && (
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3 text-xs animate-in fade-in">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-black text-amber-700 tracking-wider flex items-center gap-1">
                      <Music className="w-3.5 h-3.5" />
                      Consultoria Técnica Gemini · Unique Music
                    </span>
                    <h4 className="font-display font-bold text-sm text-stone-900 mt-0.5">
                      {calculation.query}
                    </h4>
                  </div>
                  {calculation.modelUsed && (
                    <span className="text-[10px] font-mono text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-md shrink-0">
                      {calculation.modelUsed}
                    </span>
                  )}
                </div>

                <p className="text-stone-700 leading-relaxed whitespace-pre-line">
                  {calculation.reply}
                </p>

                {calculation.roomEstimate && (
                  <div className="p-3 rounded-xl bg-slate-900 text-white grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Potência Acústica</span>
                      <strong>{calculation.roomEstimate.floorWithMarginM2}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Caixas / Monitores</span>
                      <strong>{calculation.roomEstimate.cementBags}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Canais / Interface</span>
                      <strong>{calculation.roomEstimate.mortarBags}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Custo Estimado</span>
                      <strong className="text-amber-400 font-mono-numbers">
                        {formatBRL(Number(calculation.roomEstimate.estimatedCostBRL || 0))}
                      </strong>
                    </div>
                  </div>
                )}

                {calculation.paintEstimate && (
                  <div className="p-3 rounded-xl bg-slate-900 text-white grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Área do Estúdio</span>
                      <strong>{calculation.paintEstimate.surfaceAreaM2} m²</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Acabamento / Painéis</span>
                      <strong>{calculation.paintEstimate.litersNeeded}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Aplicação</span>
                      <strong>{calculation.paintEstimate.coats}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Custo Estimado</span>
                      <strong className="text-amber-400 font-mono-numbers">
                        {formatBRL(Number(calculation.paintEstimate.estimatedCostBRL || 0))}
                      </strong>
                    </div>
                  </div>
                )}

                {calculation.items.length > 0 && (
                  <div className="bg-white p-3 rounded-xl border border-stone-200 space-y-2">
                    <p className="font-bold text-stone-900 flex items-center justify-between">
                      <span>Equipamentos Recomendados do Catálogo ({calculation.items.length}):</span>
                    </p>
                    <div className="space-y-2">
                      {calculation.items.map((item, idx) => {
                        const matched = item.matchedProductId
                          ? products.find((p) => p.id === item.matchedProductId)
                          : undefined;
                        const unitPrice = matched ? (matched.salePrice ?? matched.price) : null;
                        const outOfStock = matched ? matched.stock <= 0 : false;

                        return (
                          <div
                            key={idx}
                            className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/80 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {matched && (
                                <OptimizedImage
                                  src={matched.image}
                                  alt={matched.name}
                                  width={80}
                                  height={80}
                                  quality={70}
                                  className="w-10 h-10 rounded-lg border border-slate-200 shrink-0"
                                />
                              )}
                              <div className="min-w-0">
                                <p className="font-bold text-stone-900 truncate">
                                  {item.name}
                                </p>
                                <p className="text-[11px] text-stone-500">
                                  Qtd: <strong className="text-stone-800">{item.quantity}</strong> · {item.notes}
                                </p>
                              </div>
                            </div>

                            {matched && unitPrice !== null && (
                              <div className="flex items-center gap-2 shrink-0">
                                <div className="text-right">
                                  <span className="font-mono-numbers font-bold text-slate-900 block">
                                    {formatBRL(unitPrice)}
                                  </span>
                                  <span className="font-mono-numbers font-bold text-emerald-700 text-[10px] block">
                                    {formatBRL(getPixPrice(unitPrice))} Pix
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    openProductDetail(matched);
                                  }}
                                  className="p-1.5 rounded-lg bg-white border border-slate-200 hover:border-amber-500 text-slate-700 cursor-pointer"
                                  title="Ver detalhes do produto"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </button>
                                {!outOfStock && (
                                  <button
                                    type="button"
                                    onClick={() => addToCart(matched, 1)}
                                    className="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] cursor-pointer"
                                  >
                                    + Carrinho
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleSwitchToChatWithPhoto}
                    className="text-[11px] font-bold text-slate-700 hover:text-slate-950 underline flex items-center gap-1 cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5 text-amber-600" />
                    <span>Continuar com fotos/setup no Chat IA</span>
                  </button>
                  {calculation.items.some((i) => {
                    const p = i.matchedProductId ? products.find((pr) => pr.id === i.matchedProductId) : null;
                    return p && p.stock > 0;
                  }) && (
                    <button
                      onClick={handleAddAllToCart}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 rounded-xl font-black flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-sm"
                    >
                      <ShoppingCart className="w-4 h-4 text-stone-950" />
                      <span>Adicionar Setup ao Carrinho</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: STUDIO WALL & ACOUSTIC COLOR SIMULATOR (GEMINI AI) */}
        {activeTab === 'wall_color' && (
          <div className="mt-4 space-y-4 text-xs">
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200">
              <h4 className="font-bold text-stone-900 flex items-center gap-1.5 text-sm">
                <Paintbrush className="w-4 h-4 text-amber-600" />
                Simulador de Acústica & Cores do Estúdio com IA
              </h4>
              <p className="text-[11px] text-stone-600 mt-1">
                Envie uma foto da sua sala, home studio ou quarto musical e visualize cores e acabamentos acústicos antes de montar seu espaço.
              </p>
            </div>

            {/* Hidden file input */}
            <input
              type="file"
              ref={wallFileInputRef}
              accept="image/*"
              onChange={handleWallImageUpload}
              className="hidden"
            />

            {/* Upload & Preview Area */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Original Wall Image Box */}
              <div className="space-y-2">
                <label className="block font-bold text-stone-800">Foto Original do Estúdio / Sala:</label>
                {wallImageBase64 ? (
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 group">
                    <img src={wallImageBase64} alt="Estúdio Original" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => wallFileInputRef.current?.click()}
                      className="absolute inset-0 bg-black/50 text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Camera className="w-4 h-4 text-amber-400" />
                      <span>Trocar Foto</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => wallFileInputRef.current?.click()}
                    className="w-full aspect-[4/3] rounded-2xl border-2 border-dashed border-stone-300 hover:border-amber-500 bg-stone-50 hover:bg-amber-50/50 flex flex-col items-center justify-center text-stone-500 hover:text-amber-900 transition-all cursor-pointer p-4 text-center"
                  >
                    <Camera className="w-8 h-8 text-amber-600 mb-2" />
                    <span className="font-bold text-stone-800">Tirar Foto ou Carregar Estúdio</span>
                    <span className="text-[10px] text-stone-400 mt-0.5">Formatos JPG, PNG ou WEBP</span>
                  </button>
                )}
              </div>

              {/* Recolored AI Result Box */}
              <div className="space-y-2">
                <label className="block font-bold text-stone-800 flex items-center justify-between">
                  <span>Resultado Visual com IA:</span>
                  {recolorResultImage && (
                    <button
                      type="button"
                      onClick={() => handleDownloadImage(recolorResultImage, `estudio_uniquemusic_${selectedColorName.replace(/\s+/g, '_')}.jpg`)}
                      className="text-amber-700 hover:text-amber-900 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </button>
                  )}
                </label>

                {recolorLoading ? (
                  <div className="w-full aspect-[4/3] rounded-2xl border border-stone-200 bg-stone-900 text-white flex flex-col items-center justify-center p-4 text-center">
                    <Wand2 className="w-8 h-8 text-amber-400 animate-spin mb-2" />
                    <span className="font-bold text-amber-300">Processando Simulação por IA...</span>
                    <span className="text-[10px] text-stone-300 mt-1">Aplicando acabamento visual de estúdio em tempo real</span>
                  </div>
                ) : recolorResultImage ? (
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-amber-400 bg-stone-100 shadow-md">
                    <img src={recolorResultImage} alt="Resultado Simulado" className="w-full h-full object-cover" />
                    <div className="absolute bottom-2 left-2 right-2 bg-stone-950/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-xl text-[11px] flex items-center justify-between">
                      <span className="font-semibold truncate">{selectedColorName}</span>
                      <span className="w-3 h-3 rounded-full border border-white shrink-0" style={{ backgroundColor: selectedColorHex }} />
                    </div>
                  </div>
                ) : (
                  <div className="w-full aspect-[4/3] rounded-2xl border border-stone-200 bg-stone-100 text-stone-400 flex flex-col items-center justify-center p-4 text-center">
                    <Palette className="w-8 h-8 text-stone-300 mb-1" />
                    <span>Selecione o acabamento e clique em "Simular Visual do Estúdio"</span>
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Color Palette */}
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-stone-900 flex items-center gap-1.5 text-xs">
                  <Palette className="w-4 h-4 text-amber-600" />
                  Paleta de Acabamentos & Estúdio:
                </span>
                <span className="text-[11px] text-stone-500 font-medium">
                  Cor selecionada: <strong className="text-stone-900">{selectedColorName}</strong>
                </span>
              </div>

              {/* Color Palette Chips */}
              <div className="flex flex-wrap gap-2">
                {paletteColors.map((col, idx) => {
                  const isSelected = selectedColorHex === col.hex;
                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        setSelectedColorName(col.name);
                        setSelectedColorHex(col.hex);
                      }}
                      className={`group flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-stone-900 text-white border-amber-400 shadow-md scale-105'
                          : 'bg-white hover:bg-stone-100 text-stone-800 border-stone-200'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full border border-stone-300 shrink-0 shadow-xs" style={{ backgroundColor: col.hex }} />
                      <span className="font-bold text-[11px]">{col.name}</span>
                      {paletteColors.length > 2 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteColorFromPalette(col.hex);
                          }}
                          className="text-stone-400 hover:text-red-500 transition-colors p-0.5 ml-1 cursor-pointer opacity-0 group-hover:opacity-100"
                          title="Excluir cor da paleta"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Add New Custom Color Form */}
              <form onSubmit={handleAddColorToPalette} className="pt-2 border-t border-stone-200 flex items-center gap-2">
                <input
                  type="color"
                  value={newColorHexInput}
                  onChange={(e) => setNewColorHexInput(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer border border-stone-300 p-0 bg-transparent shrink-0"
                  title="Escolher código de cor"
                />
                <input
                  type="text"
                  placeholder="Nome da nova cor (ex: Madeira Nogal Studio)..."
                  value={newColorNameInput}
                  onChange={(e) => setNewColorNameInput(e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-white border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-amber-600"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-amber-400 text-xs font-bold rounded-xl flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Adicionar Cor</span>
                </button>
              </form>
            </div>

            {/* Action Trigger */}
            <button
              type="button"
              onClick={handleRecolorWall}
              disabled={recolorLoading || !wallImageBase64}
              className="w-full py-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-950 font-black rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <Sparkles className="w-4 h-4 text-stone-950" />
              <span>Simular Visual do Estúdio com IA</span>
            </button>
          </div>
        )}

        {/* TAB 3: 3D SETUP VISUALIZER (GEMINI AI) */}
        {activeTab === '3d_material' && (
          <div className="mt-4 space-y-4 text-xs">
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200">
              <h4 className="font-bold text-stone-900 flex items-center gap-1.5 text-sm">
                <Layers className="w-4 h-4 text-amber-600" />
                Visualizador 3D de Instrumentos no Ambiente
              </h4>
              <p className="text-[11px] text-stone-600 mt-1">
                Tire foto da sua sala, estúdio ou palco e selecione o instrumento ou equipamento que deseja visualizar posicionado no espaço antes de comprar.
              </p>
            </div>

            {/* Hidden file input */}
            <input
              type="file"
              ref={envFileInputRef}
              accept="image/*"
              onChange={handleEnvImageUpload}
              className="hidden"
            />

            {/* Upload & Render Display Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Original Environment Box */}
              <div className="space-y-2">
                <label className="block font-bold text-stone-800">Foto do Local / Cômodo:</label>
                {environmentImageBase64 ? (
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 group">
                    <img src={environmentImageBase64} alt="Ambiente Original" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => envFileInputRef.current?.click()}
                      className="absolute inset-0 bg-black/50 text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Camera className="w-4 h-4 text-amber-400" />
                      <span>Trocar Foto</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => envFileInputRef.current?.click()}
                    className="w-full aspect-[4/3] rounded-2xl border-2 border-dashed border-stone-300 hover:border-amber-500 bg-stone-50 hover:bg-amber-50/50 flex flex-col items-center justify-center text-stone-500 hover:text-amber-900 transition-all cursor-pointer p-4 text-center"
                  >
                    <Camera className="w-8 h-8 text-amber-600 mb-2" />
                    <span className="font-bold text-stone-800">Tirar Foto do Cômodo / Fachada</span>
                    <span className="text-[10px] text-stone-400 mt-0.5">Formatos JPG, PNG ou WEBP</span>
                  </button>
                )}
              </div>

              {/* Rendered 3D Result Box */}
              <div className="space-y-2">
                <label className="block font-bold text-stone-800 flex items-center justify-between">
                  <span>Render 3D do Setup por IA:</span>
                  {simulateResultImage && (
                    <button
                      type="button"
                      onClick={() => handleDownloadImage(simulateResultImage, `setup_3d_uniquemusic_${selectedMaterial.replace(/\s+/g, '_')}.jpg`)}
                      className="text-amber-700 hover:text-amber-900 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download 3D</span>
                    </button>
                  )}
                </label>

                {simulateLoading ? (
                  <div className="w-full aspect-[4/3] rounded-2xl border border-stone-200 bg-stone-900 text-white flex flex-col items-center justify-center p-4 text-center">
                    <Wand2 className="w-8 h-8 text-amber-400 animate-spin mb-2" />
                    <span className="font-bold text-amber-300">Renderizando Setup 3D...</span>
                    <span className="text-[10px] text-stone-300 mt-1">Posicionando instrumento com perspectiva e iluminação real</span>
                  </div>
                ) : simulateResultImage ? (
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-amber-400 bg-stone-100 shadow-md">
                    <img src={simulateResultImage} alt="Render 3D com Instrumento" className="w-full h-full object-cover" />
                    <div className="absolute bottom-2 left-2 right-2 bg-stone-950/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-xl text-[11px] truncate font-semibold">
                      {selectedMaterial}
                    </div>
                  </div>
                ) : (
                  <div className="w-full aspect-[4/3] rounded-2xl border border-stone-200 bg-stone-100 text-stone-400 flex flex-col items-center justify-center p-4 text-center">
                    <ImageIcon className="w-8 h-8 text-stone-300 mb-1" />
                    <span>Selecione o equipamento e clique em "Gerar Visualização 3D"</span>
                  </div>
                )}
              </div>
            </div>

            {/* Setup Selector & Custom Prompt Form */}
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
              <div>
                <label className="block font-bold text-stone-900 mb-1">Selecione o Instrumento / Equipamento a Inserir:</label>
                <select
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-600"
                >
                  <option value="Piano Digital Yamaha P-145 no Ambiente">Piano Digital Yamaha c/ Estante de Madeira</option>
                  <option value="Bateria Acústica Pearl Export com Pratos Zildjian">Bateria Acústica Pearl Export + Pratos Zildjian</option>
                  <option value="Guitarra Fender Stratocaster e Amplificador Marshall">Guitarra Fender Stratocaster + Amp Marshall</option>
                  <option value="Estação Home Studio com Monitores JBL e Interface Focusrite">Estação Home Studio c/ Monitores JBL</option>
                  <option value="Sistema PA Ativo JBL EON em Pedestal para Igreja ou Palco">Sistema PA Ativo JBL EON em Pedestal</option>
                  <option value="Violão Taylor Acústico em Suporte de Madeira">Violão Taylor Acústico em Suporte</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-900 mb-1">Instrução Adicional para a IA (Opcional):</label>
                <input
                  type="text"
                  placeholder="Ex: Posicione no canto direito ao lado da janela com iluminação quente..."
                  value={customMaterialPrompt}
                  onChange={(e) => setCustomMaterialPrompt(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-amber-600"
                />
              </div>
            </div>

            {/* Action Trigger */}
            <button
              type="button"
              onClick={handleSimulateMaterial}
              disabled={simulateLoading || !environmentImageBase64}
              className="w-full py-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-950 font-black rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <Sparkles className="w-4 h-4 text-stone-950" />
              <span>Gerar Visualização 3D do Setup com IA</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
