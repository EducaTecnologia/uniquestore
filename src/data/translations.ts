export type Language = 'pt' | 'en' | 'fr';

export interface TranslationDictionary {
  // Navigation & General
  home: string;
  categories: string;
  orders: string;
  cart: string;
  account: string;
  login: string;
  logout: string;
  searchPlaceholder: string;
  allHarvests: string;
  freshProduce: string;
  meatButcher: string;
  grainsCereals: string;
  coffeeCocoa: string;
  cheeseDairy: string;
  ecoCleaning: string;
  naturalHygiene: string;
  helpSupport: string;
  deliveryTo: string;
  searchShortcutsTitle: string;
  terms: string[];

  // Home Shelves & Callouts
  harvestNews: string;
  recentHarvestBadge: string;
  recentHarvestSub: string;
  viewAll: string;
  highlightsTitle: string;
  highlightsSub: string;
  offersWeekTitle: string;
  offersWeekSub: string;
  upToDiscount: string;
  viewAllOffers: string;
  expressDelivery: string;
  expressDeliverySub: string;
  directFromProducer: string;
  directFromProducerSub: string;
  fefoQuality: string;
  fefoQualitySub: string;
  securePayment: string;
  securePaymentSub: string;
  fieldDepartmentsTitle: string;
  fieldDepartmentsSub: string;
  bigDepartmentsTitle: string;
  aiChefTitle: string;
  aiChefSub: string;
  openAiChef: string;
  newsletterTitle: string;
  newsletterSub: string;
  newsletterPlaceholder: string;
  subscribe: string;
  itemsCount: string;

  // Cart & Checkout
  shoppingCart: string;
  continueShopping: string;
  emptyCart: string;
  cartEmptyTitle: string;
  cartEmptySubtitle: string;
  exploreProduce: string;
  freeShippingProgress: string;
  freeShippingEarned: string;
  orderSummary: string;
  couponPlaceholder: string;
  apply: string;
  couponActive: string;
  productsSubtotal: string;
  couponDiscount: string;
  deliveryFee: string;
  free: string;
  totalToPay: string;
  paymentNotice: string;
  proceedToCheckout: string;
  secureEnvironment: string;
  removeProduct: string;

  // Checkout Details
  finishOrder: string;
  stepAddress: string;
  stepSchedule: string;
  stepPayment: string;
  stepBack: string;
  backToCart: string;
  deliveryAddress: string;
  selectDeliveryTime: string;
  express35min: string;
  scheduledTime: string;
  paymentMethod: string;
  pixInstant: string;
  creditCard: string;
  cashOnDelivery: string;
  orderNotes: string;
  placeOrder: string;
  orderPlacedSuccess: string;

  // Product Card & List
  addToBag: string;
  addedToBag: string;
  organic: string;
  artisan: string;
  perUnit: string;
  reviews: string;
  noReviewsYet: string;
  ratingAverage: string;
  evaluateProduct: string;
  leaveReview: string;
  sendReview: string;
  verifiedPurchase: string;

  // User Profile
  myAccount: string;
  walletBalance: string;
  cashbackAvailable: string;
  pointsFidelity: string;
  couponsAvailable: string;
  activeOrderTrack: string;
  trackRoute: string;
  backToStore: string;
  saveChanges: string;

  // Dashboards & Roles
  roleCustomer: string;
  roleAdmin: string;
  roleOperator: string;
  roleStock: string;
  roleFinance: string;
  roleDelivery: string;
  roleCourier: string;
  adminPanel: string;
  ordersManagement: string;
  stockManagement: string;
  financialControl: string;
  deliveryLogistics: string;
  courierApp: string;
  cmsBanners: string;
  exportPdf: string;
  filterByStatus: string;

  // Footer
  institutional: string;
  aboutUs: string;
  contactSac: string;
  accountSecurity: string;
  privacyTerms: string;
  organicCert: string;
  sustainableAgro: string;
  allRightsReserved: string;

  // Language Names
  portuguese: string;
  english: string;
  french: string;
  selectLanguage: string;
}

export const translations: Record<Language, TranslationDictionary> = {
  pt: {
    home: 'Início',
    categories: 'Categorias',
    orders: 'Meus Pedidos',
    cart: 'Carrinho',
    account: 'Minha Conta',
    login: 'Entrar',
    logout: 'Sair',
    searchPlaceholder: 'Buscar guitarra Fender, piano Yamaha, bateria Pearl, microfone Shure...',
    allHarvests: 'Todos os Departamentos',
    freshProduce: 'Cordas & Guitarras',
    meatButcher: 'Teclados & Pianos',
    grainsCereals: 'Baterias & Percussão',
    coffeeCocoa: 'Áudio Profissional',
    cheeseDairy: 'Amps & Pedais',
    ecoCleaning: 'Sopro & Orquestra',
    naturalHygiene: 'Acessórios & Cordas',
    helpSupport: 'Ajuda & Luthieria',
    deliveryTo: 'Entregar no estúdio / endereço:',
    searchShortcutsTitle: 'Instrumentos mais buscados na Unique Music',
    terms: ['Guitarra Fender', 'Piano Yamaha', 'Bateria Pearl', 'Microfone Shure', 'Focusrite Scarlett', 'Violão Taylor', 'Pedaleira Boss', 'Marshall Valvulado'],

    harvestNews: 'Lançamentos & Edições Especiais',
    recentHarvestBadge: 'Lançamento',
    recentHarvestSub: 'Guitarras americanas, sintetizadores e áudio de estúdio regulados pela nossa luthieria',
    viewAll: 'Ver catálogo completo',
    highlightsTitle: 'Destaques Unique Music & Mais Vendidos',
    highlightsSub: 'Os instrumentos e equipamentos preferidos por músicos, produtores e igrejas',
    offersWeekTitle: 'Ofertas da Semana Unique Music',
    offersWeekSub: 'Preços especiais das maiores marcas mundiais com 5% OFF extra no Pix',
    upToDiscount: 'Até -20% OFF',
    viewAllOffers: 'Ver todas as ofertas',
    expressDelivery: 'Entrega Segura & Climatizada',
    expressDeliverySub: 'Embalagem reforçada e seguro total para instrumentos delicados em todo o Brasil.',
    directFromProducer: 'Revenda Oficial Autorizada',
    directFromProducerSub: 'Parceria direta com Fender, Gibson, Yamaha, Roland, Pearl, Shure e Marshall.',
    fefoQuality: 'Regulagem & Garantia Oficial',
    fefoQualitySub: 'Instrumentos de cordas conferidos por luthier antes do envio com nota fiscal.',
    securePayment: 'Condições para Músicos',
    securePaymentSub: '5% OFF imediato no Pix, faturamento para estúdios ou até 12x no cartão.',
    fieldDepartmentsTitle: 'Departamentos de Instrumentos Musicais',
    fieldDepartmentsSub: 'Navegue pelos 7 grandes setores da música com as marcas líderes mundiais',
    bigDepartmentsTitle: 'Grandes Departamentos da Música',
    aiChefTitle: 'Consultor Musical IA Unique Music',
    aiChefSub: 'Monte seu setup de palco ou home studio ideal e calcule todos os equipamentos com 1 clique.',
    openAiChef: 'Abrir Consultor Musical',
    newsletterTitle: 'Receba novidades, drops de instrumentos raros e ofertas Unique Music',
    newsletterSub: 'Fique por dentro de lançamentos Fender, Roland, Pearl e descontos exclusivos em áudio pro.',
    newsletterPlaceholder: 'Digite seu melhor e-mail...',
    subscribe: 'Cadastrar',
    itemsCount: 'produtos',

    shoppingCart: 'Carrinho de Compras',
    continueShopping: 'Continuar Comprando',
    emptyCart: 'Esvaziar Carrinho',
    cartEmptyTitle: 'Seu carrinho está vazio',
    cartEmptySubtitle: 'Adicione guitarras, violões, teclados, baterias ou equipamentos de áudio para seu setup.',
    exploreProduce: 'Explorar Instrumentos Musicais',
    freeShippingProgress: 'Faltam R$ {value} para Frete Grátis Segurado!',
    freeShippingEarned: 'Parabéns! Você ganhou Frete Grátis com Seguro Total!',
    orderSummary: 'Resumo do Pedido',
    couponPlaceholder: 'Cupom Musical (ex: UNIQUEMUSIC10)',
    apply: 'Aplicar',
    couponActive: 'Cupom ativo:',
    productsSubtotal: 'Subtotal dos instrumentos',
    couponDiscount: 'Desconto do Cupom',
    deliveryFee: 'Frete Segurado',
    free: 'Grátis',
    totalToPay: 'Total a Pagar',
    paymentNotice: 'Em até 12x no cartão ou 5% OFF no Pix',
    proceedToCheckout: 'Avançar para o Checkout',
    secureEnvironment: 'Ambiente 100% Criptografado & Seguro',
    removeProduct: 'Remover instrumento',

    finishOrder: 'Finalizar Pedido Musical',
    stepAddress: 'Endereço de Entrega',
    stepSchedule: 'Janela de Entrega',
    stepPayment: 'Pagamento',
    stepBack: 'Voltar Etapa',
    backToCart: 'Voltar ao Carrinho',
    deliveryAddress: 'Endereço de Entrega / Estúdio',
    selectDeliveryTime: 'Modalidade de Entrega',
    express35min: 'Entrega Expressa Segurada (Hoje)',
    scheduledTime: 'Entrega Agendada em Case',
    paymentMethod: 'Forma de Pagamento',
    pixInstant: 'Pix Instantâneo (5% OFF Imediato)',
    creditCard: 'Cartão de Crédito (Até 12x)',
    cashOnDelivery: 'Pagamento na Entrega / Retirada',
    orderNotes: 'Preferências de Regulagem / Entrega',
    placeOrder: 'Confirmar e Fechar Pedido',
    orderPlacedSuccess: 'Pedido Realizado com Sucesso!',

    addToBag: 'Adicionar',
    addedToBag: 'No Carrinho',
    organic: 'Garantia Oficial',
    artisan: 'Regulado por Luthier',
    perUnit: 'por',
    reviews: 'avaliações',
    noReviewsYet: 'Sem avaliações ainda',
    ratingAverage: 'Avaliação dos Músicos',
    evaluateProduct: 'Avaliar Instrumento',
    leaveReview: 'Deixe seu comentário sobre timbre e acabamento',
    sendReview: 'Enviar Avaliação',
    verifiedPurchase: 'Compra Verificada',

    myAccount: 'Minha Conta Unique Music',
    walletBalance: 'Saldo em Crédito Musical',
    cashbackAvailable: 'Cashback Acumulado',
    pointsFidelity: 'Pontos Clube Unique',
    couponsAvailable: 'Cupons Ativos',
    activeOrderTrack: 'Instrumento em Trânsito',
    trackRoute: 'Acompanhar Entrega Segurada',
    backToStore: 'Voltar para a Loja',
    saveChanges: 'Salvar Alterações',

    roleCustomer: 'Músico / Cliente',
    roleAdmin: 'Administrador Geral',
    roleOperator: 'Operador de Pedidos',
    roleStock: 'Gestor de Luthieria & Estoque',
    roleFinance: 'Financeiro & Faturamento',
    roleDelivery: 'Logística Especializada',
    roleCourier: 'Entregador Especializado',
    adminPanel: 'Painel Administrativo',
    ordersManagement: 'Gestão de Pedidos Musicais',
    stockManagement: 'Gestão de Estoque & Séries',
    financialControl: 'Controle Financeiro & Fluxo',
    deliveryLogistics: 'Logística & Envios Segurados',
    courierApp: 'Área do Entregador',
    cmsBanners: 'Gerenciador de Campanhas & Banners',
    exportPdf: 'Exportar Relatório em PDF',
    filterByStatus: 'Filtrar por status',

    institutional: 'Institucional Unique Music',
    aboutUs: 'Sobre a Unique Music & Showrooms',
    contactSac: 'Fale Conosco & Luthieria',
    accountSecurity: 'Conta e Segurança de Dados',
    privacyTerms: 'Termos de Uso e Privacidade',
    organicCert: 'Autenticidade & Garantia Oficial',
    sustainableAgro: 'Unique Music - Sua Loja Online de Instrumentos Musicais',
    allRightsReserved: 'Todos os direitos reservados. Unique Music Instrumentos Musicais Ltda.',

    portuguese: 'Português (Brasil)',
    english: 'English (US)',
    french: 'Français (France)',
    selectLanguage: 'Idioma / Language'
  },
  en: {
    home: 'Home',
    categories: 'Categories',
    orders: 'My Orders',
    cart: 'Cart',
    account: 'Account',
    login: 'Log In',
    logout: 'Log Out',
    searchPlaceholder: 'Search Fender guitar, Yamaha piano, Pearl drums, Shure mic...',
    allHarvests: 'All Departments',
    freshProduce: 'Guitars & Strings',
    meatButcher: 'Keys & Pianos',
    grainsCereals: 'Drums & Percussion',
    coffeeCocoa: 'Pro Audio & Studio',
    cheeseDairy: 'Amps & Pedals',
    ecoCleaning: 'Winds & Orchestra',
    naturalHygiene: 'Strings & Accessories',
    helpSupport: 'Support & Luthier Desk',
    deliveryTo: 'Deliver to studio / address:',
    searchShortcutsTitle: 'Top searched instruments',
    terms: ['Fender Stratocaster', 'Yamaha Piano', 'Pearl Export', 'Shure SM58', 'Focusrite Scarlett', 'Taylor Acoustic', 'Boss GX-100', 'Marshall Tube Amp'],

    harvestNews: 'New Arrivals & Signature Editions',
    recentHarvestBadge: 'New Arrival',
    recentHarvestSub: 'US guitars, synthesizers, and studio gear inspected by our luthier team',
    viewAll: 'View all instruments',
    highlightsTitle: 'Unique Music Bestsellers & Stage Picks',
    highlightsSub: 'Top-rated gear trusted by touring musicians, producers, and studios',
    offersWeekTitle: 'Weekly Music Deals',
    offersWeekSub: 'Official dealer pricing with extra 5% OFF via Pix',
    upToDiscount: 'Up to 20% OFF',
    viewAllOffers: 'View all deals',
    expressDelivery: 'Insured Express Shipping',
    expressDeliverySub: 'Climate-conscious packaging and full insurance for delicate instruments.',
    directFromProducer: 'Authorized Official Dealer',
    directFromProducerSub: 'Direct partnerships with Fender, Gibson, Yamaha, Roland, Pearl, and Shure.',
    fefoQuality: 'Luthier Setup & Warranty',
    fefoQualitySub: 'Every stringed instrument is inspected and tuned before shipping.',
    securePayment: 'Musician Financing',
    securePaymentSub: 'Instant Pix discounts, studio invoicing or up to 12x installments.',
    fieldDepartmentsTitle: 'Musical Instrument Departments',
    fieldDepartmentsSub: 'Browse 7 core music categories featuring iconic global brands',
    bigDepartmentsTitle: 'Major Music Departments',
    aiChefTitle: 'Unique Music AI Gear Advisor',
    aiChefSub: 'Plan your ideal stage rig or home studio and add matched gear in 1 click.',
    openAiChef: 'Open AI Gear Advisor',
    newsletterTitle: 'Get rare instrument drops and exclusive Unique Music offers',
    newsletterSub: 'Be the first to know about Fender, Roland, Pearl releases and studio deals.',
    newsletterPlaceholder: 'Enter your email...',
    subscribe: 'Subscribe',
    itemsCount: 'items',

    shoppingCart: 'Shopping Cart',
    continueShopping: 'Continue Shopping',
    emptyCart: 'Empty Cart',
    cartEmptyTitle: 'Your cart is empty',
    cartEmptySubtitle: 'Add guitars, keyboards, drums, or studio gear to build your setup.',
    exploreProduce: 'Explore Musical Instruments',
    freeShippingProgress: 'Add R$ {value} more for Free Insured Delivery!',
    freeShippingEarned: 'Congratulations! You unlocked Free Insured Shipping!',
    orderSummary: 'Order Summary',
    couponPlaceholder: 'Music Coupon (e.g. UNIQUEMUSIC10)',
    apply: 'Apply',
    couponActive: 'Active coupon:',
    productsSubtotal: 'Gear subtotal',
    couponDiscount: 'Coupon discount',
    deliveryFee: 'Insured Shipping',
    free: 'Free',
    totalToPay: 'Total to Pay',
    paymentNotice: 'Up to 12x on card or 5% OFF with Pix',
    proceedToCheckout: 'Proceed to Checkout',
    secureEnvironment: '100% Encrypted & Secure Environment',
    removeProduct: 'Remove item',

    finishOrder: 'Complete Music Order',
    stepAddress: 'Delivery Location',
    stepSchedule: 'Delivery Window',
    stepPayment: 'Payment',
    stepBack: 'Previous Step',
    backToCart: 'Back to Cart',
    deliveryAddress: 'Studio / Home Address',
    selectDeliveryTime: 'Delivery Option',
    express35min: 'Insured Express Delivery (Today)',
    scheduledTime: 'Scheduled Case Delivery',
    paymentMethod: 'Payment Method',
    pixInstant: 'Pix Instant (5% OFF)',
    creditCard: 'Credit Card (Up to 12x)',
    cashOnDelivery: 'Pay on Delivery / Pickup',
    orderNotes: 'Luthier Setup / Delivery Notes',
    placeOrder: 'Confirm & Place Order',
    orderPlacedSuccess: 'Order Placed Successfully!',

    addToBag: 'Add to Cart',
    addedToBag: 'In Cart',
    organic: 'Official Warranty',
    artisan: 'Luthier Inspected',
    perUnit: 'per',
    reviews: 'reviews',
    noReviewsYet: 'No reviews yet',
    ratingAverage: 'Musician Rating',
    evaluateProduct: 'Rate Gear',
    leaveReview: 'Share your feedback on tone and build',
    sendReview: 'Submit Review',
    verifiedPurchase: 'Verified Purchase',

    myAccount: 'My Unique Music Account',
    walletBalance: 'Store Credit Balance',
    cashbackAvailable: 'Cashback Earned',
    pointsFidelity: 'Unique Club Points',
    couponsAvailable: 'Active Coupons',
    activeOrderTrack: 'Gear in Transit',
    trackRoute: 'Track Insured Delivery',
    backToStore: 'Back to Store',
    saveChanges: 'Save Changes',

    roleCustomer: 'Musician / Customer',
    roleAdmin: 'General Administrator',
    roleOperator: 'Order Operator',
    roleStock: 'Luthier & Inventory Manager',
    roleFinance: 'Finance & Billing',
    roleDelivery: 'Specialized Logistics',
    roleCourier: 'Specialized Courier',
    adminPanel: 'Admin Dashboard',
    ordersManagement: 'Music Orders Hub',
    stockManagement: 'Inventory & Serial Numbers',
    financialControl: 'Financial Control',
    deliveryLogistics: 'Insured Shipping Logistics',
    courierApp: 'Courier App',
    cmsBanners: 'CMS Banner Manager',
    exportPdf: 'Export PDF Report',
    filterByStatus: 'Filter by status',

    institutional: 'Unique Music Corporate',
    aboutUs: 'About Unique Music & Showrooms',
    contactSac: 'Contact Support & Luthier',
    accountSecurity: 'Account & Security',
    privacyTerms: 'Terms of Use & Privacy',
    organicCert: 'Authenticity & Official Warranty',
    sustainableAgro: 'Unique Music - Your Online Musical Instruments Store',
    allRightsReserved: 'All rights reserved. Unique Music Instrumentos Musicais Ltda.',

    portuguese: 'Portuguese (Brazil)',
    english: 'English (US)',
    french: 'French (France)',
    selectLanguage: 'Language'
  },
  fr: {
    home: 'Accueil',
    categories: 'Catégories',
    orders: 'Mes Commandes',
    cart: 'Panier',
    account: 'Mon Compte',
    login: 'Se Connecter',
    logout: 'Déconnexion',
    searchPlaceholder: 'Rechercher guitare Fender, piano Yamaha, batterie Pearl, micro Shure...',
    allHarvests: 'Tous les Rayons',
    freshProduce: 'Cordes & Guitares',
    meatButcher: 'Claviers & Pianos',
    grainsCereals: 'Batteries & Percussions',
    coffeeCocoa: 'Audio Pro & Studio',
    cheeseDairy: 'Amplis & Pédales',
    ecoCleaning: 'Vents & Orchestre',
    naturalHygiene: 'Accessoires & Cordes',
    helpSupport: 'Aide & Lutherie',
    deliveryTo: 'Livrer au studio / adresse :',
    searchShortcutsTitle: 'Instruments les plus recherchés',
    terms: ['Guitare Fender', 'Piano Yamaha', 'Batterie Pearl', 'Micro Shure', 'Focusrite Scarlett', 'Guitare Taylor', 'Pédalier Boss', 'Ampli Marshall'],

    harvestNews: 'Nouveautés & Éditions Signature',
    recentHarvestBadge: 'Nouveau',
    recentHarvestSub: 'Guitares, synthétiseurs et matériel studio réglés par nos luthiers',
    viewAll: 'Voir tout le catalogue',
    highlightsTitle: 'Meilleures Ventes Unique Music',
    highlightsSub: 'Les instruments plébiscités par les musiciens et producteurs exigeants',
    offersWeekTitle: 'Offres Musicales de la Semaine',
    offersWeekSub: 'Tarifs revendeur officiel avec 5% de remise Pix',
    upToDiscount: 'Jusqu’à -20%',
    viewAllOffers: 'Voir toutes les offres',
    expressDelivery: 'Livraison Assurée & Sécurisée',
    expressDeliverySub: 'Emballage renforcé et assurance complète pour instruments fragiles.',
    directFromProducer: 'Revendeur Officiel Agréé',
    directFromProducerSub: 'Partenariats directs Fender, Gibson, Yamaha, Roland, Pearl et Shure.',
    fefoQuality: 'Réglage Luthier & Garantie',
    fefoQualitySub: 'Chaque instrument à cordes est vérifié et accordé avant expédition.',
    securePayment: 'Paiement Facilité',
    securePaymentSub: 'Remise immédiate Pix ou carte bancaire jusqu’à 12x.',
    fieldDepartmentsTitle: 'Rayons Instruments de Musique',
    fieldDepartmentsSub: 'Parcourez nos 7 univers musicaux avec les plus grandes marques',
    bigDepartmentsTitle: 'Grands Rayons de la Musique',
    aiChefTitle: 'Conseiller Musical IA Unique Music',
    aiChefSub: 'Concevez votre home studio ou configuration de scène idéale en 1 clic.',
    openAiChef: 'Ouvrir le Conseiller Musical',
    newsletterTitle: 'Recevez nos arrivages rares et offres Unique Music',
    newsletterSub: 'Soyez informé des nouveautés Fender, Roland, Pearl et promos studio.',
    newsletterPlaceholder: 'Entrez votre e-mail...',
    subscribe: 'S’inscrire',
    itemsCount: 'articles',

    shoppingCart: 'Panier d’Achat',
    continueShopping: 'Continuer les Achats',
    emptyCart: 'Vider le Panier',
    cartEmptyTitle: 'Votre panier est vide',
    cartEmptySubtitle: 'Ajoutez guitares, claviers, batteries ou équipements audio pour votre setup.',
    exploreProduce: 'Découvrir les Instruments',
    freeShippingProgress: 'Plus que R$ {value} pour la Livraison Assurée Gratuite !',
    freeShippingEarned: 'Félicitations ! Livraison assurée gratuite débloquée !',
    orderSummary: 'Récapitulatif de Commande',
    couponPlaceholder: 'Code Promo (ex: UNIQUEMUSIC10)',
    apply: 'Appliquer',
    couponActive: 'Code promo actif :',
    productsSubtotal: 'Sous-total équipements',
    couponDiscount: 'Remise du Coupon',
    deliveryFee: 'Livraison Assurée',
    free: 'Gratuit',
    totalToPay: 'Total à Payer',
    paymentNotice: 'Jusqu’à 12x par carte ou -5% via Pix',
    proceedToCheckout: 'Passer la Commande',
    secureEnvironment: 'Environnement 100% Chiffré & Sécurisé',
    removeProduct: 'Supprimer l’article',

    finishOrder: 'Finaliser la Commande Musicale',
    stepAddress: 'Adresse',
    stepSchedule: 'Créneau',
    stepPayment: 'Paiement',
    stepBack: 'Étape Précédente',
    backToCart: 'Retour au Panier',
    deliveryAddress: 'Adresse du Studio / Domicile',
    selectDeliveryTime: 'Mode de Livraison',
    express35min: 'Livraison Express Assurée (Aujourd’hui)',
    scheduledTime: 'Livraison Programmée',
    paymentMethod: 'Mode de Paiement',
    pixInstant: 'Pix Instantané (-5% Immédiat)',
    creditCard: 'Carte Bancaire (Jusqu’à 12x)',
    cashOnDelivery: 'Paiement à la Livraison',
    orderNotes: 'Instructions de Réglage / Livraison',
    placeOrder: 'Confirmer la Commande',
    orderPlacedSuccess: 'Commande Validée avec Succès !',

    addToBag: 'Ajouter',
    addedToBag: 'Au Panier',
    organic: 'Garantie Officielle',
    artisan: 'Réglé par Luthier',
    perUnit: 'par',
    reviews: 'avis',
    noReviewsYet: 'Aucun avis pour l’instant',
    ratingAverage: 'Note des Musiciens',
    evaluateProduct: 'Évaluer l’Instrument',
    leaveReview: 'Partagez votre avis sur le son et la lutherie',
    sendReview: 'Publier l’Avis',
    verifiedPurchase: 'Achat Vérifié',

    myAccount: 'Mon Compte Unique Music',
    walletBalance: 'Crédit Boutique Musical',
    cashbackAvailable: 'Cashback Cumulé',
    pointsFidelity: 'Points Club Unique',
    couponsAvailable: 'Bons Actifs',
    activeOrderTrack: 'Instrument en Transit',
    trackRoute: 'Suivre la Livraison Assurée',
    backToStore: 'Retour au Catalogue',
    saveChanges: 'Enregistrer',

    roleCustomer: 'Musicien / Client',
    roleAdmin: 'Administrateur Général',
    roleOperator: 'Opérateur Commandes',
    roleStock: 'Gestionnaire Lutherie & Stock',
    roleFinance: 'Finances & Facturation',
    roleDelivery: 'Logistique Spécialisée',
    roleCourier: 'Livreur Spécialisé',
    adminPanel: 'Tableau de Bord Admin',
    ordersManagement: 'Gestion des Commandes',
    stockManagement: 'Gestion des Stocks & Séries',
    financialControl: 'Contrôle Financier',
    deliveryLogistics: 'Logistique & Envois Assurés',
    courierApp: 'Espace Livreur',
    cmsBanners: 'Gestionnaire de Bannières',
    exportPdf: 'Exporter le Rapport PDF',
    filterByStatus: 'Filtrer par statut',

    institutional: 'Institutionnel Unique Music',
    aboutUs: 'À Propos de Unique Music',
    contactSac: 'Contact & Lutherie',
    accountSecurity: 'Compte & Sécurité',
    privacyTerms: 'Conditions & Confidentialité',
    organicCert: 'Authenticité & Garantie Officielle',
    sustainableAgro: 'Unique Music - Votre Magasin d’Instruments de Musique',
    allRightsReserved: 'Tous droits réservés. Unique Music Instrumentos Musicais Ltda.',

    portuguese: 'Portugais (Brésil)',
    english: 'Anglais (États-Unis)',
    french: 'Français (France)',
    selectLanguage: 'Langue'
  }
};
