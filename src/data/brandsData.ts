export interface BrandItem {
  id: string;
  name: string;
  subText: string;
  category: string;
  bgBadge: string;
  accentColor: string;
  textColor: string;
  borderClass: string;
  svgIcon: string; // Brand emblem / SVG path
}

export const TOP_ROW_BRANDS: BrandItem[] = [
  {
    id: 'b-fender',
    name: 'Fender',
    subText: 'Guitarras, Baixos & Amps',
    category: 'Cordas & Guitarras',
    bgBadge: 'bg-white',
    accentColor: '#D52B1E',
    textColor: '#D52B1E',
    borderClass: 'border-red-200 hover:border-red-500',
    svgIcon: 'fender'
  },
  {
    id: 'b-gibson',
    name: 'Gibson',
    subText: 'Les Paul & Custom Shop',
    category: 'Cordas & Guitarras',
    bgBadge: 'bg-white',
    accentColor: '#1E293B',
    textColor: '#0F172A',
    borderClass: 'border-slate-300 hover:border-slate-800',
    svgIcon: 'gibson'
  },
  {
    id: 'b-yamaha',
    name: 'Yamaha',
    subText: 'Pianos, Violões & Sopro',
    category: 'Teclas & Pianos',
    bgBadge: 'bg-white',
    accentColor: '#4B1D8F',
    textColor: '#4B1D8F',
    borderClass: 'border-purple-200 hover:border-purple-600',
    svgIcon: 'yamaha'
  },
  {
    id: 'b-roland',
    name: 'Roland',
    subText: 'Sintetizadores & V-Drums',
    category: 'Teclas & Pianos',
    bgBadge: 'bg-white',
    accentColor: '#FF6B00',
    textColor: '#EA580C',
    borderClass: 'border-orange-200 hover:border-orange-500',
    svgIcon: 'roland'
  },
  {
    id: 'b-ibanez',
    name: 'Ibanez',
    subText: 'Guitarras & Baixos Pro',
    category: 'Cordas & Guitarras',
    bgBadge: 'bg-white',
    accentColor: '#0F172A',
    textColor: '#0F172A',
    borderClass: 'border-slate-300 hover:border-slate-900',
    svgIcon: 'ibanez'
  },
  {
    id: 'b-pearl',
    name: 'Pearl',
    subText: 'Baterias & Ferragens',
    category: 'Baterias & Percussão',
    bgBadge: 'bg-white',
    accentColor: '#1E293B',
    textColor: '#0F172A',
    borderClass: 'border-stone-300 hover:border-stone-800',
    svgIcon: 'pearl'
  },
  {
    id: 'b-shure',
    name: 'Shure',
    subText: 'Microfones & Sem Fio',
    category: 'Áudio Profissional',
    bgBadge: 'bg-white',
    accentColor: '#76B900',
    textColor: '#4D7C0F',
    borderClass: 'border-lime-200 hover:border-lime-600',
    svgIcon: 'shure'
  },
  {
    id: 'b-marshall',
    name: 'Marshall',
    subText: 'Amplificadores Valvulados',
    category: 'Amplificadores & Pedais',
    bgBadge: 'bg-white',
    accentColor: '#B45309',
    textColor: '#0F172A',
    borderClass: 'border-amber-200 hover:border-amber-600',
    svgIcon: 'marshall'
  },
  {
    id: 'b-korg',
    name: 'Korg',
    subText: 'Workstations & Synths',
    category: 'Teclas & Pianos',
    bgBadge: 'bg-white',
    accentColor: '#0284C7',
    textColor: '#0F172A',
    borderClass: 'border-sky-200 hover:border-sky-600',
    svgIcon: 'korg'
  },
  {
    id: 'b-taylor',
    name: 'Taylor',
    subText: 'Violões Acústicos USA',
    category: 'Cordas & Guitarras',
    bgBadge: 'bg-white',
    accentColor: '#78350F',
    textColor: '#451A03',
    borderClass: 'border-amber-200 hover:border-amber-700',
    svgIcon: 'taylor'
  },
  {
    id: 'b-zildjian',
    name: 'Zildjian',
    subText: 'Pratos em Liga B20',
    category: 'Baterias & Percussão',
    bgBadge: 'bg-[#FACC15]',
    accentColor: '#000000',
    textColor: '#000000',
    borderClass: 'border-yellow-400 hover:border-yellow-600',
    svgIcon: 'zildjian'
  },
  {
    id: 'b-tagima',
    name: 'Tagima',
    subText: 'Guitarras & Violões BR',
    category: 'Cordas & Guitarras',
    bgBadge: 'bg-white',
    accentColor: '#0369A1',
    textColor: '#0369A1',
    borderClass: 'border-sky-200 hover:border-sky-600',
    svgIcon: 'tagima'
  }
];

export const BOTTOM_ROW_BRANDS: BrandItem[] = [
  {
    id: 'b-boss',
    name: 'Boss',
    subText: 'Pedais & Pedaleiras',
    category: 'Amplificadores & Pedais',
    bgBadge: 'bg-white',
    accentColor: '#2563EB',
    textColor: '#1D4ED8',
    borderClass: 'border-blue-200 hover:border-blue-600',
    svgIcon: 'boss'
  },
  {
    id: 'b-sennheiser',
    name: 'Sennheiser',
    subText: 'Microfones & Fones Pro',
    category: 'Áudio Profissional',
    bgBadge: 'bg-white',
    accentColor: '#0284C7',
    textColor: '#0369A1',
    borderClass: 'border-sky-200 hover:border-sky-600',
    svgIcon: 'sennheiser'
  },
  {
    id: 'b-casio',
    name: 'Casio',
    subText: 'Privia & Teclados CDP',
    category: 'Teclas & Pianos',
    bgBadge: 'bg-white',
    accentColor: '#003B95',
    textColor: '#003B95',
    borderClass: 'border-blue-200 hover:border-blue-600',
    svgIcon: 'casio'
  },
  {
    id: 'b-epiphone',
    name: 'Epiphone',
    subText: 'Clássicos Inspired by Gibson',
    category: 'Cordas & Guitarras',
    bgBadge: 'bg-white',
    accentColor: '#1E293B',
    textColor: '#0F172A',
    borderClass: 'border-slate-300 hover:border-slate-800',
    svgIcon: 'epiphone'
  },
  {
    id: 'b-martin',
    name: 'Martin & Co.',
    subText: 'Violões Dreadnought Est.1833',
    category: 'Cordas & Guitarras',
    bgBadge: 'bg-white',
    accentColor: '#92400E',
    textColor: '#78350F',
    borderClass: 'border-amber-200 hover:border-amber-700',
    svgIcon: 'martin'
  },
  {
    id: 'b-audiotechnica',
    name: 'Audio-Technica',
    subText: 'Fones M50x & Condensadores',
    category: 'Áudio Profissional',
    bgBadge: 'bg-white',
    accentColor: '#0284C7',
    textColor: '#0F172A',
    borderClass: 'border-slate-300 hover:border-sky-600',
    svgIcon: 'audiotechnica'
  },
  {
    id: 'b-focusrite',
    name: 'Focusrite',
    subText: 'Interfaces Scarlett USB-C',
    category: 'Áudio Profissional',
    bgBadge: 'bg-white',
    accentColor: '#DC2626',
    textColor: '#B91C1C',
    borderClass: 'border-red-200 hover:border-red-600',
    svgIcon: 'focusrite'
  },
  {
    id: 'b-jbl',
    name: 'JBL',
    subText: 'Caixas Ativas & Monitores',
    category: 'Áudio Profissional',
    bgBadge: 'bg-white',
    accentColor: '#EA580C',
    textColor: '#C2410C',
    borderClass: 'border-orange-200 hover:border-orange-600',
    svgIcon: 'jbl'
  },
  {
    id: 'b-tama',
    name: 'Tama',
    subText: 'Baterias & Pedais Iron Cobra',
    category: 'Baterias & Percussão',
    bgBadge: 'bg-white',
    accentColor: '#B91C1C',
    textColor: '#991B1B',
    borderClass: 'border-red-200 hover:border-red-600',
    svgIcon: 'tama'
  },
  {
    id: 'b-mapex',
    name: 'Mapex',
    subText: 'Kits Armory & Mars',
    category: 'Baterias & Percussão',
    bgBadge: 'bg-white',
    accentColor: '#0F172A',
    textColor: '#0F172A',
    borderClass: 'border-slate-300 hover:border-slate-800',
    svgIcon: 'mapex'
  },
  {
    id: 'b-behringer',
    name: 'Behringer',
    subText: 'Mesas X32 & Áudio Pro',
    category: 'Áudio Profissional',
    bgBadge: 'bg-white',
    accentColor: '#F59E0B',
    textColor: '#B45309',
    borderClass: 'border-amber-200 hover:border-amber-600',
    svgIcon: 'behringer'
  },
  {
    id: 'b-nord',
    name: 'Nord',
    subText: 'Stage Pianos Suecos',
    category: 'Teclas & Pianos',
    bgBadge: 'bg-white',
    accentColor: '#DC2626',
    textColor: '#B91C1C',
    borderClass: 'border-red-200 hover:border-red-600',
    svgIcon: 'nord'
  },
  {
    id: 'b-daddario',
    name: "D'Addario",
    subText: 'Encordoamentos NYXL & XT',
    category: 'Acessórios & Cases',
    bgBadge: 'bg-white',
    accentColor: '#0F172A',
    textColor: '#0F172A',
    borderClass: 'border-slate-300 hover:border-slate-800',
    svgIcon: 'daddario'
  },
  {
    id: 'b-ernieball',
    name: 'Ernie Ball',
    subText: 'Cordas Slinky & Correias',
    category: 'Acessórios & Cases',
    bgBadge: 'bg-white',
    accentColor: '#EA580C',
    textColor: '#C2410C',
    borderClass: 'border-orange-200 hover:border-orange-600',
    svgIcon: 'ernieball'
  },
  {
    id: 'b-selmer',
    name: 'Selmer',
    subText: 'Saxofones & Sopros Paris',
    category: 'Sopro & Orquestra',
    bgBadge: 'bg-white',
    accentColor: '#1E3A8A',
    textColor: '#1E3A8A',
    borderClass: 'border-blue-200 hover:border-blue-700',
    svgIcon: 'selmer'
  },
  {
    id: 'b-giannini',
    name: 'Giannini',
    subText: 'Violões Nylon & Encordoamentos',
    category: 'Cordas & Guitarras',
    bgBadge: 'bg-white',
    accentColor: '#047857',
    textColor: '#065F46',
    borderClass: 'border-emerald-200 hover:border-emerald-600',
    svgIcon: 'giannini'
  }
];

export const ALL_PARTNER_BRANDS: BrandItem[] = [...TOP_ROW_BRANDS, ...BOTTOM_ROW_BRANDS];
