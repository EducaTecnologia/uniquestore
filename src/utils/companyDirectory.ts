import { Category, Product } from '../types';

export interface CompanyDirectoryEntry {
  slug: string;
  name: string;
  legalName: string;
  cnpj: string;
  svgIcon: string;
  segment: string;
  originLocation: string;
  storeAddress: string;
  description: string;
  aliases: string[];
}

const normalizeKey = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

export const COMPANY_DIRECTORY: CompanyDirectoryEntry[] = [
  {
    slug: 'fender',
    name: 'Fender',
    legalName: 'Fender Musical Instruments Corp. · Brasil',
    cnpj: '01.637.895/0001-32',
    svgIcon: 'fender',
    segment: 'Guitarras, Baixos & Amplificadores Valvulados',
    originLocation: 'Corona / Califórnia · Showroom Pinheiros/SP',
    storeAddress: 'Fender Custom Lounge · Rua Teodoro Sampaio, 1850 - Pinheiros, São Paulo/SP',
    description: 'Linha oficial Stratocaster, Telecaster, Jazz Bass, Precision Bass e amplificadores valvulados regulados por luthier.',
    aliases: ['fender', 'fender musical', 'fender custom shop'],
  },
  {
    slug: 'gibson',
    name: 'Gibson',
    legalName: 'Gibson Brands Inc. · Distribuição Oficial',
    cnpj: '61.064.838/0001-33',
    svgIcon: 'gibson',
    segment: 'Guitarras Les Paul, SG & Violões Acústicos',
    originLocation: 'Nashville / EUA · CD São Paulo/SP',
    storeAddress: 'Gibson Authorized Gallery · Av. Europa, 640 - Jardins, São Paulo/SP',
    description: 'Guitarras icônicas Les Paul Standard, SG, ES-335 e violões J-45 com estojo rígido e certificado de autenticidade.',
    aliases: ['gibson', 'gibson usa', 'gibson custom'],
  },
  {
    slug: 'yamaha',
    name: 'Yamaha',
    legalName: 'Yamaha Musical do Brasil Ltda',
    cnpj: '33.042.730/0001-04',
    svgIcon: 'yamaha',
    segment: 'Pianos Digitais, Violões, Baterias & Sopros',
    originLocation: 'Hamamatsu / Japão · Centro Técnico SP',
    storeAddress: 'Yamaha Music Store · Av. Rebouças, 2120 - Pinheiros, São Paulo/SP',
    description: 'Pianos digitais Clavinova e P-Series, violões da linha F/FG/APX, baterias Stage Custom, mesas de som e saxofones.',
    aliases: ['yamaha', 'yamaha musical', 'yamaha pro audio'],
  },
  {
    slug: 'roland',
    name: 'Roland',
    legalName: 'Roland Brasil Importação e Comércio Ltda',
    cnpj: '07.358.761/0001-69',
    svgIcon: 'roland',
    segment: 'Sintetizadores, Pianos FP & Baterias V-Drums',
    originLocation: 'Cotia / SP',
    storeAddress: 'Roland Experience Center · Rua Teodoro Sampaio, 1940 - São Paulo/SP',
    description: 'Sintetizadores Fantom e Juno, pianos digitais FP-Series, baterias eletrônicas V-Drums e interfaces de áudio profissionais.',
    aliases: ['roland', 'roland brasil', 'v-drums'],
  },
  {
    slug: 'ibanez',
    name: 'Ibanez',
    legalName: 'Hoshino Gakki · Ibanez Oficial Brasil',
    cnpj: '17.469.701/0001-77',
    svgIcon: 'ibanez',
    segment: 'Guitarras RG/AZ, Baixos Soundgear & Pedais',
    originLocation: 'Nagoia / Japão · Showroom SP',
    storeAddress: 'Ibanez Guitar Corner · Rua Teodoro Sampaio, 1790 - São Paulo/SP',
    description: 'Guitarras de alta velocidade séries RG, JEM e AZ, contrabaixos Soundgear 4/5 cordas e o lendário overdrive Tube Screamer.',
    aliases: ['ibanez', 'hoshino'],
  },
  {
    slug: 'pearl',
    name: 'Pearl',
    legalName: 'Pearl Drums & Percussion · Brasil',
    cnpj: '60.851.615/0001-53',
    svgIcon: 'pearl',
    segment: 'Baterias Acústicas, Caixas & Ferragens',
    originLocation: 'Chiba / Japão · CD Barueri/SP',
    storeAddress: 'Pearl Drum Room · Av. Francisco Matarazzo, 920 - São Paulo/SP',
    description: 'Kits Export, Decade Maple e Masters, caixas Sensitone e ferragens reforçadas série 830 e 930 para palco e estúdio.',
    aliases: ['pearl', 'pearl drums'],
  },
  {
    slug: 'shure',
    name: 'Shure',
    legalName: 'Shure Brasil Equipamentos de Áudio Ltda',
    cnpj: '84.684.455/0001-63',
    svgIcon: 'shure',
    segment: 'Microfones Dinâmicos, Estúdio & Sistemas Sem Fio',
    originLocation: 'Niles / EUA · CD São Paulo/SP',
    storeAddress: 'Shure Pro Audio Lab · Av. Paulista, 2100 - São Paulo/SP',
    description: 'Microfones lendários SM58, SM57, SM7B para podcast/estúdio, sistemas sem fio BLX/SLX-D e fones in-ear SE215.',
    aliases: ['shure', 'shure pro'],
  },
  {
    slug: 'marshall',
    name: 'Marshall',
    legalName: 'Marshall Amplification · Distribuição Brasil',
    cnpj: '47.624.847/0001-40',
    svgIcon: 'marshall',
    segment: 'Amplificadores de Guitarra & Caixas 4x12',
    originLocation: 'Milton Keynes / Reino Unido · CD SP',
    storeAddress: 'Marshall Tone Room · Rua Teodoro Sampaio, 1888 - São Paulo/SP',
    description: 'Amplificadores valvulados DSL, JCM800, série MG Gold e caixas 4x12 Celestion com timbre britânico inconfundível.',
    aliases: ['marshall', 'marshall amps'],
  },
  {
    slug: 'korg',
    name: 'Korg',
    legalName: 'Korg Inc. · Importação Oficial Brasil',
    cnpj: '97.837.181/0001-47',
    svgIcon: 'korg',
    segment: 'Workstations Krome/Nautilus, Synths & Afinadores',
    originLocation: 'Tóquio / Japão · CD São Paulo/SP',
    storeAddress: 'Korg Synth Space · Alameda Lorena, 1120 - São Paulo/SP',
    description: 'Workstations Nautilus e Kross 2, sintetizadores analógicos Minilogue, arranjadores Pa-Series e afinadores Pitchblack.',
    aliases: ['korg'],
  },
  {
    slug: 'taylor',
    name: 'Taylor',
    legalName: 'Taylor Guitars · Authorized Dealer Brasil',
    cnpj: '02.075.157/0001-44',
    svgIcon: 'taylor',
    segment: 'Violões Eletroacústicos Maciços Premium',
    originLocation: 'El Cajon / EUA · Tecate · CD SP',
    storeAddress: 'Taylor Acoustic Lounge · Rua Haddock Lobo, 1320 - São Paulo/SP',
    description: 'Violões eletroacústicos com tampo maciço em Sitka Spruce e sistema de captação Expression System 2 de altíssima definição.',
    aliases: ['taylor', 'taylor guitars'],
  },
  {
    slug: 'zildjian',
    name: 'Zildjian',
    legalName: 'Avedis Zildjian Company · Brasil',
    cnpj: '61.413.282/0001-43',
    svgIcon: 'zildjian',
    segment: 'Pratos para Bateria, Baquetas & Acessórios',
    originLocation: 'Norwell / EUA · CD São Paulo/SP',
    storeAddress: 'Zildjian Cymbal Vault · Rua Cardeal Arcoverde, 1450 - São Paulo/SP',
    description: 'Sets de pratos em liga B20 séries A Custom, K Custom, S Family e Planet Z, além de baquetas em Hickory selecionado.',
    aliases: ['zildjian', 'avedis zildjian'],
  },
  {
    slug: 'tagima',
    name: 'Tagima',
    legalName: 'Marutec Music / Tagima Brasil S/A',
    cnpj: '47.624.830/0001-01',
    svgIcon: 'tagima',
    segment: 'Guitarras, Baixos & Violões Brasileiros',
    originLocation: 'São Bernardo do Campo / SP',
    storeAddress: 'Tagima Dream Store · Av. Kennedy, 720 - São Bernardo do Campo/SP',
    description: 'Guitarras da linha Brazil Hand Made, Woodstock Series, contrabaixos Millenium e violões eletroacústicos com ótimo custo-benefício.',
    aliases: ['tagima', 'tagima brasil'],
  },
  {
    slug: 'boss',
    name: 'Boss',
    legalName: 'Roland Corporation · Divisão Boss Brasil',
    cnpj: '82.743.287/0001-04',
    svgIcon: 'boss',
    segment: 'Pedais Compactos, Pedaleiras GT & Amplificadores Katana',
    originLocation: 'Cotia / SP',
    storeAddress: 'Boss Pedalboard Corner · Rua Teodoro Sampaio, 1940 - São Paulo/SP',
    description: 'Pedais lendários DS-1, BD-2, DD-8, pedaleiras multi-efeitos GX-100/GT-1000, loop stations RC e amplificadores Katana.',
    aliases: ['boss', 'boss pedals'],
  },
  {
    slug: 'sennheiser',
    name: 'Sennheiser',
    legalName: 'Sennheiser Electronic Brasil Ltda',
    cnpj: '00.464.318/0001-99',
    svgIcon: 'sennheiser',
    segment: 'Microfones Evolution, Sem Fio EW-D & Fones de Referência',
    originLocation: 'Wedemark / Alemanha · CD SP',
    storeAddress: 'Sennheiser Sound Studio · Av. Nações Unidas, 14401 - São Paulo/SP',
    description: 'Microfones vocais e835/e945, sistemas sem fio digitais EW-D, monitoramento in-ear IEM e fones de estúdio HD 650/HD 280 Pro.',
    aliases: ['sennheiser'],
  },
  {
    slug: 'casio',
    name: 'Casio',
    legalName: 'Casio Brasil Comércio de Produtos Eletrônicos Ltda',
    cnpj: '83.475.913/0001-91',
    svgIcon: 'casio',
    segment: 'Pianos Digitais Privia, Celviano & Teclados Casiotone',
    originLocation: 'Tóquio / Japão · CD Barueri/SP',
    storeAddress: 'Casio Music Space · Av. Paulista, 1650 - São Paulo/SP',
    description: 'Pianos digitais portáteis Privia PX-S1100 e CDP-S110 com teclas pesadas e timbres AiR de piano de cauda.',
    aliases: ['casio', 'casio privia', 'casiotone'],
  },
  {
    slug: 'epiphone',
    name: 'Epiphone',
    legalName: 'Epiphone · Divisão Gibson Brands Brasil',
    cnpj: '83.880.179/0001-24',
    svgIcon: 'epiphone',
    segment: 'Guitarras Les Paul, Casino & Violões Masterbilt',
    originLocation: 'CD São Paulo / SP',
    storeAddress: 'Epiphone Stage Store · Rua Teodoro Sampaio, 1810 - São Paulo/SP',
    description: 'Modelos Inspired by Gibson como Les Paul Standard 60s, SG Standard, Sheraton-II e violões J-200.',
    aliases: ['epiphone'],
  },
  {
    slug: 'martin',
    name: 'Martin & Co.',
    legalName: 'C.F. Martin & Co. · Distribuição Brasil',
    cnpj: '00.411.572/0001-76',
    svgIcon: 'martin',
    segment: 'Violões Dreadnought & Orchestra Model',
    originLocation: 'Nazareth / EUA · CD São Paulo/SP',
    storeAddress: 'Martin Heritage Room · Rua Oscar Freire, 1180 - São Paulo/SP',
    description: 'Violões acústicos referência mundial desde 1833: linhas X Series, Road Series e Standard D-28.',
    aliases: ['martin', 'martin & co', 'cf martin'],
  },
  {
    slug: 'audiotechnica',
    name: 'Audio-Technica',
    legalName: 'Audio-Technica Brasil Comércio Ltda',
    cnpj: '48.539.407/0001-18',
    svgIcon: 'audiotechnica',
    segment: 'Fones de Estúdio ATH-M50x & Microfones Condensadores',
    originLocation: 'Tóquio / Japão · CD SP',
    storeAddress: 'Audio-Technica Studio Lab · Rua Santa Ifigênia, 412 - São Paulo/SP',
    description: 'Fones de monitoramento profissional ATH-M50x e M40x, microfones condensadores AT2020/AT2035 e toca-discos LP120X.',
    aliases: ['audio-technica', 'audiotechnica', 'audio technica'],
  },
  {
    slug: 'focusrite',
    name: 'Focusrite',
    legalName: 'Focusrite Audio Engineering · Brasil',
    cnpj: '60.561.719/0001-17',
    svgIcon: 'focusrite',
    segment: 'Interfaces de Áudio Scarlett & Kits de Gravação',
    originLocation: 'High Wycombe / Reino Unido · CD SP',
    storeAddress: 'Focusrite Home Studio Hub · Rua dos Pinheiros, 640 - São Paulo/SP',
    description: 'Interfaces USB-C Scarlett Solo, 2i2 e 4i4 4ª geração com pré-amplificadores de baixíssimo ruído e modo Air.',
    aliases: ['focusrite', 'scarlett'],
  },
  {
    slug: 'jbl',
    name: 'JBL',
    legalName: 'Harman do Brasil / JBL Professional',
    cnpj: '05.331.490/0001-18',
    svgIcon: 'jbl',
    segment: 'Caixas Ativas PA EON, PAs Portáteis & Monitores de Estúdio',
    originLocation: 'Nova Santa Rita / RS · CD SP',
    storeAddress: 'JBL Pro Experience · Av. Santo Amaro, 2890 - São Paulo/SP',
    description: 'Caixas acústicas ativas EON715, torres EON ONE MK2 e monitores de estúdio 305P/308P MkII para mixagem precisa.',
    aliases: ['jbl', 'jbl pro', 'harman'],
  },
  {
    slug: 'tama',
    name: 'Tama',
    legalName: 'Hoshino Gakki · Tama Drums Brasil',
    cnpj: '61.064.838/0030-78',
    svgIcon: 'tama',
    segment: 'Baterias Imperialstar/Superstar & Pedais Iron Cobra',
    originLocation: 'Nagoia / Japão · CD SP',
    storeAddress: 'Tama Drum Bunker · Av. Pompéia, 1450 - São Paulo/SP',
    description: 'Baterias acústicas de alta projeção, caixas SLP e pedais duplos Iron Cobra e Speed Cobra líderes em precisão.',
    aliases: ['tama', 'tama drums'],
  },
  {
    slug: 'mapex',
    name: 'Mapex',
    legalName: 'KHS Musical · Mapex Drums Brasil',
    cnpj: '52.044.918/0001-09',
    svgIcon: 'mapex',
    segment: 'Baterias Venus, Mars, Armory & Black Panther',
    originLocation: 'CD São Paulo / SP',
    storeAddress: 'Mapex Percussion Point · Rua Teodoro Sampaio, 1710 - São Paulo/SP',
    description: 'Kits híbridos em Birch/Maple com bordas SONIClear, estantes reforçadas e caixas lendárias Black Panther.',
    aliases: ['mapex', 'mapex drums'],
  },
  {
    slug: 'behringer',
    name: 'Behringer',
    legalName: 'Music Tribe / Behringer Brasil',
    cnpj: '75.084.644/0001-13',
    svgIcon: 'behringer',
    segment: 'Mesas Digitais X32/XR18, Interfaces & Synths',
    originLocation: 'CD Curitiba / PR · SP',
    storeAddress: 'Behringer Pro Mix · Rua Santa Ifigênia, 580 - São Paulo/SP',
    description: 'Consoles digitais X32 e X-Air XR18 com pré-amplificadores Midas, caixas ativas, controladores MIDI e sintetizadores.',
    aliases: ['behringer', 'music tribe'],
  },
  {
    slug: 'nord',
    name: 'Nord',
    legalName: 'Clavia DMI AB · Nord Keyboards Brasil',
    cnpj: '45.990.181/0001-89',
    svgIcon: 'nord',
    segment: 'Stage Pianos, Electro & Lead Synthesizers',
    originLocation: 'Estocolmo / Suécia · CD São Paulo/SP',
    storeAddress: 'Nord Red Stage · Av. Brasil, 620 - São Paulo/SP',
    description: 'Teclados suecos artesanais Nord Stage 4, Nord Electro 6D e Nord Piano 5 com bibliotecas de pianos e órgãos impecáveis.',
    aliases: ['nord', 'clavia nord', 'nord keyboards'],
  },
  {
    slug: 'daddario',
    name: "D'Addario",
    legalName: "D'Addario & Company · Brasil",
    cnpj: '53.296.273/0001-91',
    svgIcon: 'daddario',
    segment: 'Encordoamentos NYXL, XS, Palhetas & Afinadores',
    originLocation: 'Farmingdale / NY · CD São Paulo/SP',
    storeAddress: "D'Addario Strings Bar · Rua Teodoro Sampaio, 1840 - São Paulo/SP",
    description: 'Cordas para guitarra elétrica EXL/NYXL, violão aço Phosphor Bronze XT, nylon Pro-Arte e acessórios de manutenção.',
    aliases: ["d'addario", 'daddario', 'd addario'],
  },
  {
    slug: 'ernieball',
    name: 'Ernie Ball',
    legalName: 'Ernie Ball Inc. · Distribuição Brasil',
    cnpj: '45.865.920/0001-61',
    svgIcon: 'ernieball',
    segment: 'Cordas Slinky, Correias Jacquard & Pedais de Volume',
    originLocation: 'Coachella / EUA · CD São Paulo/SP',
    storeAddress: 'Ernie Ball Rock Shop · Rua Teodoro Sampaio, 1890 - São Paulo/SP',
    description: 'Encordoamentos Regular/Super Slinky, Cobalt, Paradigm, correias resistentes e cabos instrumentais blindados.',
    aliases: ['ernie ball', 'ernieball', 'slinky'],
  },
  {
    slug: 'selmer',
    name: 'Selmer',
    legalName: 'Henri Selmer Paris · Importação Oficial',
    cnpj: '76.635.689/0001-92',
    svgIcon: 'selmer',
    segment: 'Saxofones Alto/Tenor, Clarinetes & Boquilhas',
    originLocation: 'Mantes-la-Ville / França · CD SP',
    storeAddress: 'Atelier Selmer Sopros · Alameda Gabriel Monteiro da Silva, 1450 - São Paulo/SP',
    description: 'Saxofones profissionais de concerto, boquilhas Concept e acessórios franceses de sopro e orquestra.',
    aliases: ['selmer', 'henri selmer', 'selmer paris'],
  },
  {
    slug: 'giannini',
    name: 'Giannini',
    legalName: 'Giannini S/A · Indústria Brasileira desde 1900',
    cnpj: '45.985.371/0001-08',
    svgIcon: 'giannini',
    segment: 'Violões Clássicos, Violas Caipiras & Encordoamentos',
    originLocation: 'Salto / SP',
    storeAddress: 'Casa Giannini 1900 · Av. Ipiranga, 790 - Centro, São Paulo/SP',
    description: 'Tradição brasileira desde 1900 em violões de nylon séries Start e Performance, violas caipiras, cavaquinhos e cordas.',
    aliases: ['giannini', 'giannini s a'],
  },
];

export const resolveCompanyBySlugOrName = (slugOrName?: string | null): CompanyDirectoryEntry => {
  if (!slugOrName) return COMPANY_DIRECTORY[0];
  const norm = normalizeKey(slugOrName);

  const exactSlug = COMPANY_DIRECTORY.find((c) => c.slug === slugOrName.toLowerCase());
  if (exactSlug) return exactSlug;

  const aliasMatch = COMPANY_DIRECTORY.find(
    (c) => normalizeKey(c.name) === norm || c.aliases.some((a) => normalizeKey(a) === norm)
  );
  if (aliasMatch) return aliasMatch;

  const partialMatch = COMPANY_DIRECTORY.find(
    (c) =>
      norm.includes(normalizeKey(c.name)) ||
      normalizeKey(c.name).includes(norm) ||
      c.aliases.some((a) => norm.includes(normalizeKey(a)))
  );
  if (partialMatch) return partialMatch;

  return COMPANY_DIRECTORY[0];
};

export const resolveCompanyFromProduct = (product: Pick<Product, 'brand' | 'producer' | 'originLocation'>): CompanyDirectoryEntry => {
  const candidate = product.brand || product.producer || 'Fender';
  const resolved = resolveCompanyBySlugOrName(candidate);
  if (resolved) return resolved;

  return {
    slug: normalizeKey(candidate).replace(/\s+/g, '-') || 'uniquemusic',
    name: candidate,
    legalName: product.producer || candidate,
    cnpj: '12.345.678/0001-90',
    svgIcon: normalizeKey(candidate).split(' ')[0] || 'uniquemusic',
    segment: 'Instrumentos Musicais & Áudio Profissional',
    originLocation: product.originLocation || 'Brasil',
    storeAddress: 'Loja Oficial · Centro de Distribuição Unique Music',
    description: `Catálogo oficial de instrumentos e equipamentos ${candidate} com garantia nacional e regulagem técnica.`,
    aliases: [normalizeKey(candidate)],
  };
};

export const getProductsForCompany = (products: Product[], company: CompanyDirectoryEntry): Product[] => {
  return products.filter((p) => {
    const resolved = resolveCompanyFromProduct(p);
    return resolved.slug === company.slug;
  });
};

export interface CompanyCategoryGroup {
  category: Category;
  products: Product[];
  subcategories: string[];
}

export const groupProductsByCategory = (
  companyProducts: Product[],
  categories: Category[]
): CompanyCategoryGroup[] => {
  const groups: CompanyCategoryGroup[] = [];

  for (const cat of categories) {
    const matching = companyProducts.filter((p) => p.categoryId === cat.id);
    if (matching.length > 0) {
      const subcategories = Array.from(new Set(matching.map((p) => p.subcategory).filter(Boolean)));
      groups.push({
        category: cat,
        products: matching,
        subcategories,
      });
    }
  }

  const knownIds = new Set(categories.map((c) => c.id));
  const others = companyProducts.filter((p) => !knownIds.has(p.categoryId));
  if (others.length > 0) {
    groups.push({
      category: {
        id: 'cat-outros',
        name: 'Outros Instrumentos & Acessórios',
        slug: 'outros-instrumentos',
        description: 'Itens complementares da loja.',
        iconName: 'Music',
        image: others[0].image,
        itemCount: others.length,
        subcategories: [],
      },
      products: others,
      subcategories: Array.from(new Set(others.map((p) => p.subcategory).filter(Boolean))),
    });
  }

  return groups;
};
