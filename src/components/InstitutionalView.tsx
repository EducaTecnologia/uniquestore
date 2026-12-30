import React, { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Phone,
  Mail,
  ShieldCheck,
  Briefcase,
  Truck,
  FileText,
  Lock,
  Send
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const InstitutionalView: React.FC = () => {
  const { activeInstitutionalSlug, openInstitutional, setActiveView, showToast } = useApp();

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('Dúvida sobre Pedido');
  const [contactMessage, setContactMessage] = useState('');

  const [courierName, setCourierName] = useState('');
  const [courierPhone, setCourierPhone] = useState('');
  const [courierVehicle, setCourierVehicle] = useState('Furgão Climatizado');
  const [courierCity, setCourierCity] = useState('');

  const currentSlug = activeInstitutionalSlug || 'institucional';

  const pages = [
    { slug: 'institucional', label: 'Sobre a Unique Music', icon: Building2 },
    { slug: 'fale-conosco', label: 'Fale Conosco & Televendas', icon: Phone },
    { slug: 'contas-e-seguranca', label: 'Segurança & Faturamento PJ', icon: ShieldCheck },
    { slug: 'carreiras', label: 'Trabalhe Conosco', icon: Briefcase },
    { slug: 'entregadores', label: 'Logística Especializada', icon: Truck },
    { slug: 'termos-e-condicoes', label: 'Termos e Condições de Venda', icon: FileText },
    { slug: 'codigo-de-conduta', label: 'Garantia & Luthieria', icon: ShieldCheck },
    { slug: 'privacidade', label: 'Política de Privacidade (LGPD)', icon: Lock },
    { slug: 'dicas-de-seguranca', label: 'Conservação & Cuidados', icon: ShieldCheck },
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Sua mensagem foi enviada à equipe de especialistas da Unique Music!', 'success');
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  const handleCourierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Cadastro de parceiro logístico recebido com sucesso!', 'success');
    setCourierName('');
    setCourierPhone('');
    setCourierCity('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Top Bar with Back Button */}
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-stone-200">
        <button
          onClick={() => setActiveView('ecommerce')}
          className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-amber-700 font-semibold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar à Loja</span>
        </button>

        <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
          Central Institucional Unique Music
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Navigation Sidebar */}
        <aside className="md:col-span-1 space-y-1">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-3 shadow-xs">
            <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider px-2 py-1.5 mb-1">
              Institucional Unique Music
            </p>
            {pages.map((p) => {
              const Icon = p.icon;
              const isActive = currentSlug === p.slug;

              return (
                <button
                  key={p.slug}
                  onClick={() => openInstitutional(p.slug)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center gap-2.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-amber-50 text-amber-950 font-bold border border-amber-300'
                      : 'text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-600' : 'text-stone-400'}`} />
                  <span className="truncate">{p.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Content Area (3 cols) */}
        <main className="md:col-span-3 bg-white rounded-3xl border border-stone-200/80 p-6 sm:p-8 shadow-xs">
          
          {/* 1. INSTITUCIONAL */}
          {currentSlug === 'institucional' && (
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-amber-700 font-black">
                Quem Somos
              </span>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-stone-900">
                Sua Loja Completa de Instrumentos Musicais & Áudio Profissional
              </h1>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                A <strong>Unique Music</strong> nasceu com a missão de conectar músicos, igrejas, estúdios, produtoras e escolas de música aos melhores instrumentos do mundo. Trabalhamos com estoque oficial e regulagem técnica das principais marcas globais: Fender, Gibson, Yamaha, Roland, Shure, Pearl, Taylor e Marshall.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                  <span className="font-display font-extrabold text-2xl text-amber-950 font-mono-numbers block">
                    12.000+
                  </span>
                  <span className="text-xs text-amber-900 font-bold mt-1 block">
                    Instrumentos & Áudio em Estoque
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-center">
                  <span className="font-display font-extrabold text-2xl text-stone-900 font-mono-numbers block">
                    100%
                  </span>
                  <span className="text-xs text-stone-600 font-bold mt-1 block">
                    Procedência & Garantia Oficial
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-stone-900 text-amber-400 border border-stone-800 text-center">
                  <span className="font-display font-extrabold text-2xl font-mono-numbers block">
                    2 Horas
                  </span>
                  <span className="text-xs text-stone-300 font-bold mt-1 block">
                    Retirada Expressa em Pinheiros
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
                <h3 className="font-display font-bold text-base text-stone-900">
                  Inspeção de Luthieria & Transporte Especializado
                </h3>
                <p>
                  Antes do envio, cordas, teclas e equipamentos valvulados passam por inspeção técnica e embalagem acolchoada reforçada. Nossa frota climatizada garante que pianos digitais, baterias e guitarras cheguem afinados e protegidos ao seu estúdio ou palco.
                </p>
              </div>
            </div>
          )}

          {/* 2. FALE CONOSCO */}
          {currentSlug === 'fale-conosco' && (
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-amber-700 font-black">
                Atendimento & Consultoria Musical
              </span>
              <h1 className="font-display font-extrabold text-2xl text-stone-900">
                Fale Conosco — Atendimento ao Músico & Estúdios
              </h1>
              <p className="text-xs text-stone-600">
                Segunda a sexta das 09h00 às 19h00, e aos sábados das 09h00 às 16h00.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl border border-stone-200 flex items-center gap-3">
                  <Phone className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-stone-900 block">WhatsApp Consultoria & Orçamentos</span>
                    <span className="text-xs text-stone-500 font-mono-numbers">(11) 98765-4321</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl border border-stone-200 flex items-center gap-3">
                  <Mail className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-stone-900 block">E-mail Comercial & Projetos PJ</span>
                    <span className="text-xs text-stone-500">contato@uniquemusic.com.br</span>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleContactSubmit} className="space-y-3 pt-4 border-t border-stone-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Seu Nome / Razão Social</label>
                    <input
                      type="text"
                      required
                      placeholder="Estúdio Harmonia Ltda."
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-amber-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Seu E-mail</label>
                    <input
                      type="email"
                      required
                      placeholder="contato@seuestudio.com.br"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-amber-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Assunto</label>
                  <select
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  >
                    <option value="Cotação para Projeto">Projeto de Sonorização (Igrejas, Estúdios, Escolas)</option>
                    <option value="Dúvida sobre Pedido">Dúvida sobre Pedido ou Rastreio Seguro</option>
                    <option value="Faturamento PJ">Condições de Faturamento PJ / Boleto 28 dias</option>
                    <option value="Luthieria e Regulagem">Agendamento de Luthieria & Regulagem</option>
                    <option value="Outros">Outros Assuntos</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Mensagem ou Lista de Equipamentos</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Descreva os instrumentos, microfones ou equipamentos de áudio que precisa..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-amber-600"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-stone-950 rounded-xl text-xs font-black transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar Mensagem</span>
                </button>
              </form>
            </div>
          )}

          {/* 3. CONTA E SEGURANÇA */}
          {currentSlug === 'contas-e-seguranca' && (
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-amber-700 font-black">
                Privacidade & Segurança
              </span>
              <h1 className="font-display font-extrabold text-2xl text-stone-900">
                Conta, Faturamento PJ e Segurança de Dados
              </h1>
              <p className="text-xs text-stone-600 leading-relaxed">
                Na Unique Music, seus dados cadastrais, números de série de instrumentos, notas fiscais eletrônicas (NF-e) e pagamentos são protegidos por criptografia bancária e governança alinhada à LGPD.
              </p>

              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3 text-xs">
                <h3 className="font-bold text-stone-900">Vantagens do Cadastro PJ (Estúdios, Igrejas e Produtoras)</h3>
                <ul className="list-disc pl-5 space-y-1 text-stone-700">
                  <li>Condições especiais de faturamento via boleto (28 dias) mediante análise cadastral.</li>
                  <li>Emissão automatizada de NF-e para o CNPJ da instituição, igreja ou produtora.</li>
                  <li>Consultor técnico de áudio e instrumentos dedicado para montagem de riders e projetos.</li>
                </ul>
              </div>

              <div className="space-y-2 text-xs">
                <h3 className="font-bold text-stone-900">Privacidade de Dados (DPO)</h3>
                <p className="text-stone-600">
                  Para exercer seus direitos de titular de dados ou atualizar cadastros fiscais: <strong>privacidade@uniquemusic.com.br</strong>.
                </p>
              </div>
            </div>
          )}

          {/* 4. CARREIRAS */}
          {currentSlug === 'carreiras' && (
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-amber-700 font-black">
                Trabalhe Conosco
              </span>
              <h1 className="font-display font-extrabold text-2xl text-stone-900">
                Carreiras na Unique Music
              </h1>
              <p className="text-xs text-stone-600 leading-relaxed">
                Faça parte da loja de instrumentos musicais e áudio profissional que mais inova no Brasil.
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl border border-stone-200 hover:border-amber-400 transition-colors">
                  <span className="text-[10px] uppercase font-bold text-amber-700 tracking-wider">
                    Oficina & Inspeção · Presencial
                  </span>
                  <h4 className="font-bold text-sm text-stone-900 mt-0.5">Luthier / Técnico de Regulagem de Cordas</h4>
                  <p className="text-xs text-stone-500">Showroom Pinheiros - Rua Teodoro Sampaio, SP</p>
                </div>

                <div className="p-4 rounded-2xl border border-stone-200 hover:border-amber-400 transition-colors">
                  <span className="text-[10px] uppercase font-bold text-amber-700 tracking-wider">
                    Comercial Áudio Pro · Híbrido
                  </span>
                  <h4 className="font-bold text-sm text-stone-900 mt-0.5">Consultor Técnico de Áudio & Instrumentos</h4>
                  <p className="text-xs text-stone-500">São Paulo e Atendimento Nacional</p>
                </div>
              </div>
            </div>
          )}

          {/* 5. ENTREGADORES E FROTA */}
          {currentSlug === 'entregadores' && (
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-amber-700 font-black">
                Logística & Transporte Seguro
              </span>
              <h1 className="font-display font-extrabold text-2xl text-stone-900">
                Seja um Parceiro Logístico Unique Music
              </h1>
              <p className="text-xs text-stone-600 leading-relaxed">
                Operamos com <strong>furgões climatizados</strong> e veículos utilitários acolchoados para transporte seguro de pianos digitais, baterias, amplificadores e caixas acústicas.
              </p>

              <form onSubmit={handleCourierSubmit} className="space-y-3 pt-4 border-t border-stone-100">
                <h3 className="font-bold text-sm text-stone-900">Cadastre seu Veículo</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Seu nome ou razão social"
                    value={courierName}
                    onChange={(e) => setCourierName(e.target.value)}
                    className="p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Telefone / WhatsApp com DDD"
                    value={courierPhone}
                    onChange={(e) => setCourierPhone(e.target.value)}
                    className="p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={courierVehicle}
                    onChange={(e) => setCourierVehicle(e.target.value)}
                    className="p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  >
                    <option value="Furgão Climatizado">Furgão Climatizado (Pianos & Baterias)</option>
                    <option value="Van Executiva / Utilitário">Van Executiva / Utilitário (Baú Acolchoado)</option>
                    <option value="Moto Expressa c/ Case">Moto Expressa c/ Case (Pedais & Acessórios)</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Cidade / Base Operacional"
                    value={courierCity}
                    onChange={(e) => setCourierCity(e.target.value)}
                    className="p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-stone-950 rounded-xl text-xs font-black transition-colors cursor-pointer shadow-sm"
                >
                  Cadastrar Veículo / Parceiro
                </button>
              </form>
            </div>
          )}

          {/* 6. TERMOS DE USO */}
          {currentSlug === 'termos-e-condicoes' && (
            <div className="space-y-4 text-xs sm:text-sm text-stone-600 leading-relaxed">
              <span className="text-xs uppercase tracking-widest text-amber-700 font-black">
                Legal
              </span>
              <h1 className="font-display font-extrabold text-2xl text-stone-900">
                Termos e Condições de Fornecimento Unique Music
              </h1>
              <p>
                Estes termos regem a venda de instrumentos musicais e equipamentos de áudio pela plataforma Unique Music. Todas as mercadorias acompanham Nota Fiscal, número de série registrado e garantia oficial de fábrica conforme o Código de Defesa do Consumidor.
              </p>
              <h3 className="font-bold text-stone-900">1. Entrega com Embalagem Anti-Impacto e Seguro</h3>
              <p>
                Todos os envios contam com seguro integral contra avarias de transporte até a confirmação de recebimento no endereço informado pelo comprador.
              </p>
              <h3 className="font-bold text-stone-900">2. Conferência de Lacres e Acessórios</h3>
              <p>
                Recomendamos a conferência da integridade da embalagem, fonte original e manual no ato da entrega, especialmente para pianos, amplificadores valvulados e interfaces de áudio.
              </p>
            </div>
          )}

          {/* 7. GARANTIAS */}
          {currentSlug === 'codigo-de-conduta' && (
            <div className="space-y-4 text-xs sm:text-sm text-stone-600 leading-relaxed">
              <span className="text-xs uppercase tracking-widest text-amber-700 font-black">
                Garantia Oficial & Luthieria
              </span>
              <h1 className="font-display font-extrabold text-2xl text-stone-900">
                Garantia, Trocas e Luthieria Unique Music
              </h1>
              <p>
                Trabalhamos exclusivamente com distribuidores oficiais e importadoras autorizadas no Brasil. Todos os instrumentos de corda passam por check-list de oitavas, ação das cordas e elétrica antes da expedição.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Troca ou devolução garantida em até 7 dias para produtos sem marcas de uso na embalagem original.</li>
                <li>Suporte autorizado para marcas oficiais (Fender, Gibson, Yamaha, Roland, Shure, Pearl, Marshall).</li>
                <li>Canal de atendimento pós-venda e luthieria: <strong>posvenda@uniquemusic.com.br</strong>.</li>
              </ul>
            </div>
          )}

          {/* 8. PRIVACIDADE LGPD */}
          {currentSlug === 'privacidade' && (
            <div className="space-y-4 text-xs sm:text-sm text-stone-600 leading-relaxed">
              <span className="text-xs uppercase tracking-widest text-amber-700 font-black">
                LGPD
              </span>
              <h1 className="font-display font-extrabold text-2xl text-stone-900">
                Política de Privacidade & Proteção de Dados
              </h1>
              <p>
                A Unique Music trata os dados de seus clientes em estrita conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
              </p>
              <h3 className="font-bold text-stone-900">Finalidade dos Dados</h3>
              <p>
                Utilizamos dados cadastrais e de endereço estritamente para emissão de NF-e, seguro de carga, envio do pedido e atendimento pós-venda de garantia.
              </p>
            </div>
          )}

          {/* 9. CONSERVAÇÃO E CUIDADOS */}
          {currentSlug === 'dicas-de-seguranca' && (
            <div className="space-y-4 text-xs sm:text-sm text-stone-600 leading-relaxed">
              <span className="text-xs uppercase tracking-widest text-amber-700 font-black">
                Conservação & Cuidados
              </span>
              <h1 className="font-display font-extrabold text-2xl text-stone-900">
                Boas Práticas de Conservação de Instrumentos
              </h1>
              <p>
                Para prolongar a vida útil e manter a afinação e o timbre original dos seus instrumentos:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Mantenha violões, guitarras e instrumentos de madeira longe de sol direto e umidade excessiva (ideal entre 45% e 55%).</li>
                <li>Utilize reguladores de voltagem ou filtros de linha de qualidade ao conectar amplificadores valvulados e interfaces.</li>
                <li>Guarde seus instrumentos em hardcases ou bags acolchoados após o uso e limpe as cordas com flanela seca.</li>
              </ul>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

