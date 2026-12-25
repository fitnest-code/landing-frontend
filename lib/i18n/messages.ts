import type { Locale } from "./config";

export type Messages = {
  nav: {
    payment: string;
    allPayments: string;
    hallsHint: string;
    fitStoreHint: string;
    aboutHint: string;
    corporate: string;
    contactHint: string;
    halls: string;
    plans: string;
    market: string;
    faq: string;
    bmi: string;
    login: string;
    signup: string;
    howItWorks: string;
    business: string;
    downloadApp: string;
    partners: string;
    toggleTheme: string;
  };
  cookies: {
    title: string;
    text: string;
    allow: string;
    decline: string;
    manage: string;
    close: string;
    alwaysOn: string;
    necessary: string;
    necessaryText: string;
    statistics: string;
    statisticsText: string;
    confirm: string;
    allowAll: string;
  };
  footer: {
    privacy: string;
    terms: string;
    feedback: string;
    contact: string;
    tagline: string;
    platform: string;
    company: string;
    partnership: string;
    howItWorks: string;
    halls: string;
    plans: string;
    fitStore: string;
    bmi: string;
    about: string;
    news: string;
    corporate: string;
    becomePartner: string;
    faq: string;
    copyright: string;
  };
  home: {
    heroTitle: string;
    heroDescription: string;
    heroLine1Before: string;
    heroLine1Accent: string;
    heroLine2: string;
    heroLine3: string;
    viewPackages: string;
    heroGyms: string;
    heroTrainers: string;
    heroPlatinum: string;
    heroPlans: string;
    heroPause: string;
    heroPlay: string;
    downloadTitle: string;
    downloadDescription: string;
    downloadClose: string;
    qrDownloadTitle: string;
    qrDownloadSubtitle: string;
    packageTiers: string;
    packageLevelsLabel: string;
    qrSuccessTitle: string;
    qrSuccessMeta: string;
    activePackage: string;
    goldLabel: string;
    visitsPerMonth: string;
    visitsUsed: string;
    stats: { value: string; label: string }[];
    howTitle: string;
    howEyebrow: string;
    trustedBy: string;
    howHeading: string;
    howItems: { step: string; title: string; tag: string }[];
    howQrChips: string[];
    whyEyebrow: string;
    whyHeading: string;
    whySubtitle: string;
    whyCards: { title: string; desc: string }[];
    gymsEyebrow: string;
    gymsHeading: string;
    allGyms: string;
    subscriptionTitle: string;
    subscriptionHeading: string;
    subscriptionDescription: string;
    viewPlans: string;
    plansEyebrow: string;
    plansHeading: string;
    monthShort: string;
    mostPopular: string;
    bestValue: string;
    selectPackage: string;
    savingsLabel: string;
    planFeatures: Record<string, string[]>;
    paymentEyebrow: string;
    paymentHeading: string;
    paymentSubtitle: string;
    details: string;
    mobileTitle: string;
    mobileHeading: string;
    mobileDescription: string;
    appEyebrow: string;
    appHeading: string;
    appDescription: string;
    appFeatures: { title: string; desc: string }[];
    ecoEyebrow: string;
    ecoHeading: string;
    corporateTitle: string;
    corporateDesc: string;
    corporateCta: string;
    partnerTitle: string;
    partnerDesc: string;
    partnerCta: string;
    storeEyebrow: string;
    storeHeading: string;
    storeDescription: string;
    storeCta: string;
    storeItems: { title: string; subtitle: string }[];
    bmiEyebrow: string;
    bmiHeading: string;
    bmiDescription: string;
    heightLabel: string;
    weightLabel: string;
    bmiHealthyWeight: string;
    bmiLow: string;
    bmiNormal: string;
    bmiOver: string;
    bmiObese: string;
    monthlyPlan: string;
    trialPlan: string;
    entry: string;
    unlimitedEntry: string;
    oldPrice: string;
    features: string;
    gymEntryCount: string;
    freezeDays: string;
    carouselAria: string;
    planAria: string;
  };
  offers: {
    eyebrow: string;
    heroTitle: string;
    heroDescription: string;
    months: string;
    whatAwaits: string;
    includedGyms: string;
    appHeading: string;
    appDescription: string;
    benefits: { label: string; value?: string; checked?: boolean }[];
    moreFeatures: string;
    lessFeatures: string;
    faq: {
      title: string;
      description: string;
      contact: string;
      items: { question: string; answer: string }[];
    };
    ctaTitle: string;
    ctaDescription: string;
  };
  hemreylik: {
    title: string;
    subtitle: string;
    termsTitle: string;
    termsDescription: string;
    discounts: { months: string; text: string; percent: string; price: string }[];
    period: { title: string; description: string };
    rules: { title: string; description: string }[];
    slides: {
      bolOdeTitle: string;
      bolOdeSubtitle: string;
      abbTitle: string;
      abbSubtitle: string;
      cardTitle: string;
    };
    tabs: { hemreylik: string; bolOde: string; abb: string; card: string };
  };
  paymentOptions: {
    eyebrow: string;
    listDescription: string;
    otherTitle: string;
    stepsTitle: string;
    stepsDescription: string;
    calculator: { plan: string; payments: string; total: string; basis: string };
    birbankTitle: string;
    birbankDescription: string;
    abbTitle: string;
    abbDescription: string;
    coinEyebrow: string;
    coinTitle: string;
    coinDescription: string;
    bobTitle: string;
    bobDescription: string;
    zeroPercent: string;
    commission: string;
    upTo12Months: string;
    installment: string;
    learnMore: string;
    abbDetail: {
      back: string;
      howTitle: string;
      howDescription: string;
      steps: { title: string; description: string }[];
      termsTitle: string;
      termsDescription: string;
      periodColumn: string;
      commissionColumn: string;
      planTitle: string;
      planDescription: string;
      planFacts: { label: string; value: string }[];
      planNotes: string[];
      planListTitle: string;
      planItems: { title: string; description: string }[];
    };
    birbankDetail: {
      back: string;
      howTitle: string;
      howDescription: string;
      steps: { title: string; description: string }[];
      termsTitle: string;
      termsDescription: string;
      periodColumn: string;
      commissionColumn: string;
      planTitle: string;
      planDescription: string;
      planFacts: { label: string; value: string }[];
      planNotes: string[];
      planListTitle: string;
      planItems: string[];
    };
    bobDetail: {
      back: string;
      howTitle: string;
      howDescription: string;
      steps: { title: string; description: string }[];
      termsTitle: string;
      termsDescription: string;
      periodColumn: string;
      commissionColumn: string;
    };
    coinDetail: {
      back: string;
      calcTitle: string;
      calcDescription: string;
      facts: { value: string; label: string }[];
      rulesTitle: string;
      sections: { title: string; body: string }[];
    };
  };
  fitMarket: {
    heroTitle: string;
    heroDescription: string;
    newBadge: string;
    discount: string;
    listEmpty: string;
  };
  centers: {
    eyebrow: string;
    heroTitle: string;
    heroDescription: string;
    found: string;
    showMap: string;
    mapHintCtrl: string;
    mapHintCommand: string;
    mapHintTouch: string;
    searchPlace: string;
    cityDistrict: string;
    rayon: string;
    trainingTypes: string;
    membership: string;
    view: string;
    viewBig: string;
    viewList: string;
    viewGrid: string;
    pages: string;
    previousPage: string;
    nextPage: string;
    loadMore: string;
    allOption: string;
    reset: string;
    closeFilters: string;
    listEmpty: string;
    workHours: string;
    detailsAria: string;
    detailsSubtitle: string;
    previousImage: string;
    nextImage: string;
    aboutGym: string;
    aboutText: string;
    amenities: string;
    /** "{count}" is replaced with the number of services. */
    planServices: string;
    planIncluded: string;
    note: string;
    equipment: string;
    equipmentText: string;
    coaches: string;
    contact: string;
    address: string;
    workHoursTitle: string;
    map: string;
    gymAccess: string;
    viewSubscriptions: string;
    planNotIncluded: string;
    directions: string;
    allPhotos: string;
    pausePhotos: string;
    playPhotos: string;
    openUntil: string;
    opensAt: string;
    closedNow: string;
    closedDay: string;
    everyDay: string;
    general: string;
    women: string;
    men: string;
  };
  faq: {
    title: string;
    contactBefore: string;
    contactAfter: string;
    searchPlaceholder: string;
    search: string;
    categories: string;
    count: string;
    other: string;
    empty: string;
    emptySearch: string;
  };
  news: {
    eyebrow: string;
    title: string;
    description: string;
    backToList: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  contact: {
    title: string;
    description: string;
    emailLabel: string;
    addressLabel: string;
    address: string;
    hoursLabel: string;
    hours: string;
    phoneLabel: string;
    talkTitle: string;
    callNow: string;
    questionTab: string;
    partnerTab: string;
    formTitle: string;
    formSubtitle: string;
    name: string;
    email: string;
    topic: string;
    topics: { value: string; label: string }[];
    message: string;
    send: string;
    sending: string;
    successTitle: string;
    success: string;
    errorTitle: string;
    error: string;
  };
  corporate: {
    gymsText: string;
    whyTitle: string;
    whyText: string;
    citiesText: string;
    otherCities: string;
    gymsLink: string;
    networkText: string;
    networkLabel: string;
    title: string;
    description: string;
    formTitle: string;
    formSubtitle: string;
    name: string;
    company: string;
    phone: string;
    email: string;
    employees: string;
    employeeOptions: { value: string; label: string }[];
    notes: string;
    submit: string;
    sending: string;
    successTitle: string;
    success: string;
    errorTitle: string;
    error: string;
    benefitsTitle: string;
    benefits: { title: string; text: string }[];
    howTitle: string;
    howText: string;
    steps: { title: string; text: string }[];
  };
  partner: {
    title: string;
    description: string;
    heroCta: string;
    calculatorTitle: string;
    visitsLabel: string;
    levelLabel: string;
    ratePerVisit: string;
    bronze: string;
    silver: string;
    gold: string;
    platinum: string;
    revenueLabel: string;
    whyTitle: string;
    reasons: { title: string; text: string }[];
    formTitle: string;
    formSubtitle: string;
    gymName: string;
    contactName: string;
    phone: string;
    email: string;
    activity: string;
    activityOptions: { value: string; label: string }[];
    addActivity: string;
    customActivity: string;
    submit: string;
    sending: string;
    successTitle: string;
    success: string;
    errorTitle: string;
    error: string;
  };
  about: {
    title: string;
    description: string;
    introTitle: string;
    introText: string;
    missionTitle: string;
    missionText: string;
    goalsTitle: string;
    goalsText: string;
    valuesTitle: string;
    values: { title: string; text: string }[];
  };
  feedback: {
    title: string;
    subtitle: string;
    requestType: string;
    complaint: string;
    suggestion: string;
    other: string;
  };
  privacy: {
    title: string;
    subtitle: string;
    updatedLabel: string;
    empty: string;
  };
  terms: {
    title: string;
    subtitle: string;
    updatedLabel: string;
    empty: string;
  };
  bmi: {
    heroTitle: string;
    heroDescription: string;
    panelTitle: string;
    meaningTitle: string;
    meaningDescription: string;
    ranges: Record<"underweight" | "normal" | "overweight" | "obesity", string>;
    limitsTitle: string;
    limitsDescription: string;
    limits: { id: "muscle" | "gender" | "age" | "pregnancy"; title: string; description: string }[];
    age: string;
    gender: string;
    male: string;
    female: string;
    noResult: string;
    facts: string;
    goalLabel: string;
    restingCalories: string;
    kcal: string;
    childNote: string;
    goalsTitle: string;
    goalsDescription: string;
    goals: { id: string; title: string }[];
    phone: string;
    phonePlaceholder: string;
    email: string;
    consent: string;
    contactCta: string;
    contactSuccess: string;
    contactSuccessTitle: string;
    contactErrorTitle: string;
    contactError: string;
    contactSending: string;
    privacy: string;
    phoneError: string;
    emailError: string;
    metricsError: string;
    goalError: string;
    consentError: string;
    metaMessages: Record<
      "underweight" | "normal" | "overweight" | "obesity",
      string
    >;
    infoItems: { id: string; title: string; description: string }[];
  };
  forms: {
    tooShort: string;
    tooLong: string;
    phone: string;
    email: string;
    choose: string;
    limitTitle: string;
    limit: string;
  };
  links: {
    title: string;
    text: string;
  };
  status: {
    notFoundTitle: string;
    home: string;
    errorTitle: string;
    errorText: string;
    retry: string;
  };
  payment: {
    success: string;
    failed: string;
    paymentMethod: string;
    date: string;
    status: string;
    successStatus: string;
    failedStatus: string;
  };
};

const az: Messages = {
  nav: {
    payment: "Ödəniş",
    allPayments: "Bütün ödəniş imkanları",
    hallsHint: "Sənə yaxın zalı tap",
    fitStoreHint: "Partnyor mağazalarda endirim",
    aboutHint: "FitNest nədir, məqsədimiz nədir",
    corporate: "Korporativ əməkdaşlıq",
    contactHint: "Sualını yaz, cavab verək",
    halls: "Fitness mərkəzləri",
    plans: "Abunəlik",
    market: "Fit market",
    faq: "FAQ",
    bmi: "BMI",
    login: "Daxil ol",
    signup: "Qeydiyyatdan keç",
    howItWorks: "Necə işləyir",
    business: "Biznes",
    downloadApp: "Tətbiqi yüklə",
    partners: "Partnyorlarımız",
    toggleTheme: "İşıqlı / qaranlıq rejim",
  },
  cookies: {
    title: "Kuki ayarları",
    text: "Saytı yaxşılaşdırmaq üçün statistika kukilərindən istifadə etmək istəyirik.",
    allow: "İcazə ver",
    decline: "İmtina et",
    manage: "Ayarlar",
    close: "Bağla",
    alwaysOn: "Həmişə aktiv",
    necessary: "Zəruri kukilər",
    necessaryText: "Dili, açıq və ya tünd rejimi və kuki seçiminizi yadda saxlayır. Onlarsız sayt düzgün işləmir.",
    statistics: "Statistika kukiləri",
    statisticsText: "Google Analytics və Yandex Metrika açılan səhifələri, klikləri və səhifədəki hərəkətləri qeyd edir.",
    confirm: "Seçimi saxla",
    allowAll: "Hamısına icazə ver",
  },
  footer: {
    privacy: "Məxfilik siyasəti",
    terms: "İstifadə şərtləri",
    feedback: "Bizə təklifiniz",
    contact: "Əlaqə",
    tagline:
      "Bir abunə ilə yüzlərlə fitness mərkəzinə çıxış. Azərbaycanın fitness və sağlam həyat ekosistemi.",
    platform: "Platforma",
    company: "Haqqımızda",
    partnership: "Əməkdaşlıq",
    howItWorks: "Necə işləyir",
    halls: "Fitness mərkəzləri",
    plans: "Abunəlik",
    fitStore: "FitStore",
    bmi: "BMİ",
    about: "Biz kimik",
    news: "Xəbərlər",
    corporate: "Korporativ əməkdaşlıq",
    becomePartner: "Partnyor ol",
    faq: "FAQ",
    copyright: "© 2026 FitNest",
  },
  home: {
    heroTitle: "Bir abunə: aktiv həyatın bütün imkanları",
    heroDescription:
      "FitNest tətbiqini endir, sənə uyğun paketi seç və {n} fitness\nmərkəzinə QR kodla daxil ol. Zallar, hovuzlar, yoqa studiyaları:\nhamısı bir tətbiqdə.",
    heroLine1Before: "Bir",
    heroLine1Accent: "abunə",
    heroLine2: "Aktiv həyatın",
    heroLine3: "bütün imkanları.",
    viewPackages: "Paketlərə bax",
    heroGyms: "Fitness mərkəzi",
    heroTrainers: "Məşqçi",
    heroPlatinum: "Platinum zal",
    heroPlans: "Paket səviyyəsi",
    heroPause: "Videonu dayandır",
    heroPlay: "Videonu oynat",
    downloadTitle: "FitNest‑i telefonuna yüklə",
    downloadDescription: "Planını seç, ödə və zala QR kodla daxil ol.",
    downloadClose: "Bağla",
    qrDownloadTitle: "QR-kodu oxut",
    qrDownloadSubtitle: "Kamerayla skan et, tətbiqə keç",
    packageTiers: "Bronze · Silver · Gold · Platinum",
    packageLevelsLabel: "4 paket səviyyəsi",
    qrSuccessTitle: "QR giriş uğurlu",
    qrSuccessMeta: "Dream Body Pilates · 18:04",
    activePackage: "AKTİV PAKET",
    goldLabel: "Gold",
    visitsPerMonth: "12 giriş / ay",
    visitsUsed: "7 giriş istifadə olunub",
    stats: [
      { value: "{n}", label: "Fitness mərkəzi\nbir şəbəkədə" },
      { value: "45", label: "Platinum səviyyəli\npremium məkan" },
      { value: "12", label: "Giriş hər ay,\nistənilən mərkəzə" },
      { value: "4", label: "Paket səviyyəsi\nBronze     Platinum" },
    ],
    howTitle: "Dörd sadə addım. Məşqə hazırsan.",
    howEyebrow: "Necə işləyir",
    trustedBy: "{n} partnyor bizə güvənir",
    howHeading: "Dörd sadə addım.\nMəşqə hazırsan.",
    howItems: [
      { step: "Birinci addım", title: "Tətbiqi endir", tag: "App Store və Google Play" },
      { step: "İkinci addım", title: "Abunəliyini seç", tag: "Bronze-dan Platinum-a" },
      { step: "Üçüncü addım", title: "Uyğun məkanı tap", tag: "Sənə ən yaxın" },
      { step: "Dördüncü addım", title: "QR ilə daxil ol", tag: "Kart lazım deyil" },
    ],
    howQrChips: ["Skan et", "Giriş təsdiqləndi", "Məşqə başla"],
    whyEyebrow: "Niyə bir abunə?",
    whyHeading: "Bir zala bağlı qalma.\nÖz ritmini seç.",
    whySubtitle: "Öz qrafikinə uyğun məşq et:\n1, 3, 6 və ya 12 aylıq çevik seçim.",
    whyCards: [
      { title: "QR ilə sürətli giriş", desc: "Fiziki üzvlük kartı lazım deyil. Tətbiqi aç, kodu oxut." },
      { title: "{n} fitness mərkəzi", desc: "Bir zalın qrafikinə bağlı qalma. Paketinə uyğun məkanı özün seç." },
      { title: "Yaxınlığındakı mərkəz", desc: "Harada olsan, sənə ən yaxın mərkəzi seçirsən." },
      { title: "Fərqli aktivliklər", desc: "Zal, hovuz, yoqa, pilates və daha çox." },
    ],
    gymsEyebrow: "Zallar",
    gymsHeading: "Şəhərin ən yaxşı məkanları.",
    allGyms: "Bütün zallar",
    subscriptionTitle: "Abunəlik",
    subscriptionHeading: "Hədəflərinə uyğun planı seç",
    subscriptionDescription: "ilə daha balanslı, sağlam və aktiv həyata addım at.",
    viewPlans: "Planlara bax",
    plansEyebrow: "Abunəlik",
    plansHeading: "Ayda 12 giriş.\nZalı sən seç.",
    monthShort: "ay",
    mostPopular: "Ən çox seçilən",
    bestValue: "Ən sərfəli",
    selectPackage: "Paketi seç",
    savingsLabel: "qənaət",
    planFeatures: {
      bronze: [
        "12 giriş / ay",
        "19 Bronze səviyyəli zal",
        "Qrup məşqləri",
        "Tətbiqdə fəaliyyət izləmə",
      ],
      silver: [
        "12 giriş / ay",
        "Silver və Bronze zallar",
        "Qrup məşqləri",
        "Tətbiqdə fəaliyyət izləmə",
      ],
      gold: [
        "12 giriş / ay",
        "Gold və aşağı səviyyəli zallar",
        "Qrup məşqləri",
        "Tətbiqdə fəaliyyət izləmə",
      ],
      platinum: [
        "12 giriş / ay",
        "Bütün səviyyəli zallar",
        "Qrup məşqləri",
        "Tətbiqdə fəaliyyət izləmə",
      ],
    },
    paymentEyebrow: "Xüsusi ödəniş imkanları",
    paymentHeading: "ABB kartı ilə ödə",
    paymentSubtitle: "Debet və taksit kartlarından istifadə et",
    details: "Ətraflı",
    mobileTitle: "Mobil FitNest",
    mobileHeading: "Sağlam həyat tərzinə bir addım da yaxınlaş",
    mobileDescription: "ilə bədənini, zehnini və motivasiyanı balansda saxla.",
    appEyebrow: "FitNest tətbiqi",
    appHeading: "Hərəkət et, kəşf et.\nFitNest-lə yaşa",
    appDescription:
      "Fitnessdən yoqa və pilatesə, üzgüçülükdən wellness-ə: aktiv həyat üçün ehtiyacın olan hər şey bir tətbiqdə.",
    appFeatures: [
      {
        title: "Öz məkanını tap",
        desc: "{n} mərkəz arasından fəaliyyət növünə, məsafəyə və abunəliyinə uyğun seçim et.",
      },
      {
        title: "QR-la rahat daxil ol",
        desc: "Növbə gözləmə, kodu oxut və məşqə başla.",
      },
      {
        title: "FitStore fürsətlərini kəşf et",
        desc: "Tərəfdaş mağazalardan idman qidalarını, idman geyim və aksessuarları xüsusi endirimlə əldə et.",
      },
      {
        title: "Nəticələrini izlə",
        desc: "Ziyarətlərini, aktivliyini və qalan istifadə limitlərini istənilən vaxt yoxla.",
      },
    ],
    ecoEyebrow: "Birlikdə böyüyək",
    ecoHeading: "FitNest ekosistemində yerini tap.",
    corporateTitle: "Korporativ müştərilər",
    corporateDesc:
      "Komandanıza fitness və wellness imtiyazı verin. Çevik həllər, sadə idarəetmə, xoşbəxt əməkdaşlar.",
    corporateCta: "Korporativ təklif al",
    partnerTitle: "Fitness mərkəzləri",
    partnerDesc:
      "Mərkəzinizi FitNest şəbəkəsinə qoşun. Yeni üzvlər qazanın, doluluq artırın, gəlirinizi böyüdün.",
    partnerCta: "Tərəfdaş ol",
    storeEyebrow: "FitStore",
    storeHeading: "Məşqdən sonrası da bizdə.",
    storeDescription:
      "FitStore: FitNest tətbiqinin daxilində idman və sağlamlıq məhsulları bölməsi. Tərəfdaş mağazaların təkliflərini kəşf et, endirimlə sifariş ver.",
    storeCta: "FitStore tanı",
    storeItems: [
      { title: "Protein və qida əlavələri", subtitle: "5%-dək endirim" },
      { title: "İdman geyimləri", subtitle: "Tərəfdaş mağazalar" },
      { title: "Aksesuar və avadanlıq", subtitle: "Seçilmiş təkliflər" },
    ],
    bmiEyebrow: "BMİ",
    bmiHeading: "Bədən kütlə\nindeksini öyrən.",
    bmiDescription:
      "Boy və çəki məlumatlarını daxil et, BMI-ni hesabla və nəticən haqqında məlumat al.",
    heightLabel: "Boy",
    weightLabel: "Çəki",
    bmiHealthyWeight: "Boyuna uyğun normal çəki",
    bmiLow: "Aşağı",
    bmiNormal: "Normal",
    bmiOver: "Artıq çəki",
    bmiObese: "Obez",
    monthlyPlan: "aylıq plan",
    trialPlan: "Sınaq planı",
    entry: "giriş",
    unlimitedEntry: "limitsiz giriş",
    oldPrice: "Köhnə qiymət",
    features: "plan xüsusiyyətləri",
    gymEntryCount: "Zallara giriş sayı",
    freezeDays: "gün dondurma",
    carouselAria: "Abunəlik planları karuseli",
    planAria: "abunəlik planı",
  },
  offers: {
    eyebrow: "Abunəlik",
    heroTitle: "Ayda 12 giriş.\nZalı sən seç.",
    heroDescription:
      "Bronze ilə başla, Platinum ilə bütün zalların qapısını aç.",
    months: "ay",
    whatAwaits: "planlarında səni nələr gözləyir?",
    includedGyms: "Paketə daxil olan zallar",
    appHeading: "Sağlam həyat tərzinə bir addım da yaxınlaş",
    appDescription: "ilə bədənini, zehnini və motivasiyanı balansda saxla.",
    benefits: [
      { label: "Zallara giriş sayı", value: "16" },
      { label: "Fərdi qəza", checked: true },
      { label: "İdman mağazaları", value: "10% endirim" },
      { label: "Fərdi qəza", value: "10% endirim" },
      { label: "Kosmetologiya", value: "10% endirim" },
      { label: "Məşq proqramları", checked: true },
      { label: "Diet proqramı", checked: true },
      { label: "Tur paketə endirim", checked: true },
      { label: "Spa və hovuza giriş", checked: true },
      { label: "Nutrisioloq qəbulu", value: "ayda 1 dəfə" },
      { label: "Məşqçi ilə konsultasiya", value: "ayda 3 dəfə" },
    ],
    moreFeatures: "Daha {n} üstünlük",
    lessFeatures: "Daha az göstər",
    faq: {
      title: "Tez-tez verilən suallar",
      description: "Abunəlik və ödəniş haqqında bilməli olduqların.",
      contact: "Bizə yaz",
      items: [
        {
          question: "Abunəliyi necə alım?",
          answer:
            "FitNest tətbiqində “Abunəlik” bölməsinə keç, paketini seç və ödəniş et. Paket ödənişdən dərhal sonra aktiv olur.",
        },
        {
          question: "Paketlər nə ilə fərqlənir?",
          answer:
            "Zalların sayı, xidmətlər və tərəfdaş endirimləri ilə. Hər növbəti paketə əvvəlki paketlərin zalları və xidmətləri də daxildir.",
        },
        {
          question: "Giriş sayı nə deməkdir?",
          answer:
            "Paketə daxil olan bütün zallar üzrə ümumi giriş limitindir. Girişlərini bir zalda da, fərqli zallarda da istifadə edə bilərsən.",
        },
        {
          question: "Hansı üsullarla ödəmək olar?",
          answer:
            "Bank kartı, Apple Pay və ya Google Pay ilə.",
        },
        {
          question: "Paketimi dəyişə bilərəm?",
          answer:
            "Bəli, cari paketin giriş limiti bitəndən sonra. Tətbiqdə “Abunəliyi dəyiş” düyməsinə toxun.",
        },
        {
          question: "Abunəlik avtomatik yenilənir?",
          answer:
            "Yalnız 1 aylıq abunəlikdə “Avtomatik yenilənmə”ni aktiv etmisənsə. Onu aktiv abunəlik ekranında söndürə bilərsən.",
        },
        {
          question: "Abunəliyi ləğv edə bilərəm?",
          answer:
            "Xeyr, alınmış abunəlik ləğv edilmir. Avtomatik yenilənməni isə söndürə bilərsən.",
        },
      ],
    },
    ctaTitle: "Abunəliyini seçdin? Tətbiqdə aktivləşdir.",
    ctaDescription:
      "Abunəlik yalnız FitNest tətbiqi üzərindən alınır. Endir, paketini seç və ilk məşqinə bu gün başla.",
  },
  hemreylik: {
    title: "Həmrəylik endirimləri",
    subtitle: "3, 6 və 12 aylıq abunəlikləri\nHəmrəylik qiyməti ilə al.",
    termsTitle: "Kampaniya şərtləri",
    termsDescription: "3, 6 və 12 aylıq abunəliklərdə 50%-dək endirim qazan!",
    discounts: [
      { months: "3", text: "aylıq al - ", percent: "20 % endirim", price: "Platinum • 600 AZN əvəzinə 480 AZN" },
      { months: "6", text: "aylıq al - ", percent: "25 % endirim", price: "Platinum • 1.218 AZN əvəzinə 913,50 AZN" },
      { months: "12", text: "aylıq al - ", percent: "50 % endirim", price: "Platinum • 2.400 AZN əvəzinə 1.200 AZN" },
    ],
    period: {
      title: "Kampaniya 1-31 dekabr keçərlidir.",
      description: "31 dekabr 23:59, Bakı vaxtı",
    },
    rules: [
      { title: "Hər istifadəçi", description: "1 dəfə yararlana bilər." },
      { title: "1 aylıq abunəlik", description: "kampaniyaya daxil deyil." },
      { title: "Endirim", description: "avtomatik əlavə olunur." },
      { title: "FitCoin", description: "endirimli məbləğə tətbiq olunur." },
    ],
    slides: {
      bolOdeTitle: "Məşqi yox,\nÖdənişi **BÖL**",
      bolOdeSubtitle: "FitNest abunəliyini Birbank “Böl ödə” ilə hissə-hissə ödə",
      abbTitle: "ABB ilə indi al, sonra ödə",
      abbSubtitle: "3, 6 və 12 aylıq abunəliklər üçün keçərlidir.",
      cardTitle: "Birbank debet və taksit kartları ilə ödə",
    },
    tabs: {
      hemreylik: "Həmrəylik endirimləri",
      bolOde: "Birbank ilə Böl-Ödə",
      abb: "ABB ilə indi al, sonra ödə",
      card: "Birbank debet və taksit kartları ilə ödə",
    },
  },
  paymentOptions: {
    eyebrow: "Xüsusi ödəniş imkanları",
    listDescription: "Abunəliyi birdəfəlik, taksitlə və ya Coin ilə ödə.",
    otherTitle: "Digər ödəniş imkanları",
    stepsTitle: "Necə ödəmək olar?",
    stepsDescription: "Üç addımda abunəliyini taksitlə al.",
    calculator: {
      plan: "Abunəlik planı",
      payments: "{n} bərabər ödəniş",
      total: "Cəmi",
      basis: "{n} aylıq abunəliyin qiymətinə görə",
    },
    birbankTitle: "Birbank kartı ilə ödə",
    birbankDescription:
      "FitNest abunəliyini Birbank debet və taksit kartları, həmçinin “Böl ödə” imkanı ilə əldə et.",
    abbTitle: "ABB kartı ilə ödə",
    abbDescription:
      "FitNest abunəliyini ABB debet və taksit kartları, həmçinin “İndi al, sonra ödə” imkanı ilə əldə et.",
    coinEyebrow: "FitNest Coin",
    coinTitle: "Coin qazan və daha\nçox faydalan",
    coinDescription:
      "FitNest-də aktiv olduqca Coin qazan, topladığın Coin-lərlə xüsusi imkanlardan, endirimlərdən və tərəfdaş təkliflərindən yararlan.",
    bobTitle: "Bank of Baku kartı ilə ödə",
    bobDescription:
      "FitNest abunəliyini Bank of Baku kartları ilə taksitlə əldə et və sağlam həyatına fasilə vermə.",
    zeroPercent: "0%",
    commission: "komissiya",
    upTo12Months: "12 ayadək",
    installment: "taksit imkanı",
    learnMore: "Ətraflı bax",
    abbDetail: {
      back: "Xüsusi təkliflər",
      howTitle: "Kartlar",
      howDescription:
        "ABB kart sahibləri FitNest abunəliyini taksit imkanından istifadə edərək əldə edə bilərlər. Abunəlik ödənişini daha rahat şəkildə hissələrə böl və məşqlərinə davam et.",
      steps: [
        {
          title: "Abunəliyi seç",
          description: "Sənə uyğun FitNest abunəliyini seç.",
        },
        {
          title: "ABB kartını seç",
          description: "Ödəniş zamanı ABB kartından\nistifadə et.",
        },
        {
          title: "Taksitlə ödə",
          description: "Seçdiyin taksit müddətinə böl və məşqlərinə başla.",
        },
      ],
      termsTitle: "Taksit şərtləri",
      termsDescription:
        "FitNest abunəliyini aşağıdakı taksit müddətləri ilə komissiyasız əldə edə bilərsiz.",
      periodColumn: "Taksit müddəti",
      commissionColumn: "Komissiya",
      planTitle: "İndi al, sonra ödə",
      planDescription: "Konkret limit və müddət müraciətin nəticəsinə görə müəyyən olunur.",
      planFacts: [
        { label: "Məbləğ", value: "100–5000 ₼" },
        { label: "Müddət", value: "24 ayadək" },
        { label: "İllik faiz", value: "Müştəri üçün yoxdur" },
        { label: "FİFD", value: "0% – 30.23%" },
      ],
      planNotes: ["Zaminsiz və girovsuz"],
      planListTitle: "Ödəniş planı",
      planItems: [
        { title: "2 həftədən bir", description: "Daha tez-tez, kiçik hissələrlə" },
        { title: "Ayda 1 dəfə", description: "Aylıq rahat ödəniş" },
      ],
    },
    birbankDetail: {
      back: "Xüsusi təkliflər",
      howTitle: "Kartlar",
      howDescription:
        "Birkart sahibləri FitNest abunəliyini taksit imkanından istifadə edərək əldə edə bilərlər. Abunəlik ödənişini daha rahat şəkildə hissələrə böl və məşqlərinə davam et.",
      steps: [
        {
          title: "Abunəliyi seç",
          description: "Sənə uyğun FitNest abunəliyini seç.",
        },
        {
          title: "Birbank kartını seç",
          description: "Ödəniş zamanı Birbank kartından\nistifadə et.",
        },
        {
          title: "Taksitlə ödə",
          description: "Seçdiyin taksit müddətinə böl və məşqlərinə başla.",
        },
      ],
      termsTitle: "Taksit şərtləri",
      termsDescription:
        "FitNest abunəliyini aşağıdakı taksit müddətləri ilə komissiyasız əldə edə bilərsiz.",
      periodColumn: "Taksit müddəti",
      commissionColumn: "Komissiya",
      planTitle: "Böl-Ödə",
      planDescription: "Abunəliyi dərhal əldə et, məbləği 2 ay ərzində 4 bərabər hissədə ödə.",
      planFacts: [
        { label: "Limit", value: "50-400 ₼" },
        { label: "Ödəniş", value: "4 hissə" },
        { label: "Müddət", value: "2 ay" },
        { label: "Faiz", value: "0%" },
      ],
      planNotes: [
        "Ödənişə əməl etsən, faiz və komissiya yoxdur.",
        "Kartında pul olması tələb olunmur.",
      ],
      planListTitle: "Kimlər müraciət edə bilər",
      planItems: [
        "18–67 yaş",
        "Rəsmi gəlir",
        "Son iş yerində ən azı 3 ay staj (pensiyaçılar üçün staj tələbi yoxdur)",
        "FİN kod və Birbank-da qeydiyyatlı mobil nömrə",
      ],
    },
    bobDetail: {
      back: "Xüsusi təkliflər",
      howTitle: "Kartlar",
      howDescription:
        "Bank of Baku kart sahibləri FitNest abunəliyini taksit imkanından istifadə edərək əldə edə bilərlər. Abunəlik ödənişini daha rahat şəkildə hissələrə böl və məşqlərinə davam et.",
      steps: [
        {
          title: "Abunəliyi seç",
          description: "Sənə uyğun FitNest abunəliyini seç.",
        },
        {
          title: "Bank of Baku kartını seç",
          description: "Ödəniş zamanı Bank of Baku kartından\nistifadə et.",
        },
        {
          title: "Taksitlə ödə",
          description: "Seçdiyin taksit müddətinə böl və məşqlərinə başla.",
        },
      ],
      termsTitle: "Taksit şərtləri",
      termsDescription:
        "FitNest abunəliyini aşağıdakı taksit müddətləri ilə komissiyasız əldə edə bilərsiz.",
      periodColumn: "Taksit müddəti",
      commissionColumn: "Komissiya",
    },
    coinDetail: {
      back: "Xüsusi təkliflər",
      calcTitle: "Coin-lərin neçə manatdır?",
      calcDescription: "Coin sayını seç, abunəlik alanda nə qədər az ödəyəcəyini gör.",
      facts: [
        { value: "50 Coin", label: "qeydiyyatdan keçəndə hədiyyə" },
        { value: "1 ₼ = 1 Coin", label: "faktiki ödədiyin hər manat üçün" },
        { value: "12 ay", label: "ilk Coin-dən sonra etibarlıdır" },
      ],
      rulesTitle: "Coin qaydaları",
      sections: [
        {
          title: "Ümumi müddəalar",
          body: "FitNest Coin istifadəçilərə platformada aktivliklərinə görə Coin qazanmaq və əldə etdikləri Coin-lərdən abunəlik alışında istifadə etmək imkanı yaradır. Coin sistemi istifadəçilərin FitNest-də daha aktiv olmasını və platformanın imkanlarından faydalanmasını dəstəkləyir.",
        },
        {
          title: "Coin hesablanması",
          body: "Yeni qeydiyyatdan keçən istifadəçiyə 50 Coin hədiyyə edilir. Endirimlər tətbiq edildikdən sonra faktiki ödənilən hər 1 AZN üçün 1 Coin qazanılır.",
        },
        {
          title: "Coin-lərin dəyəri",
          body: "20 Coin = 1 AZN. Topladığınız Coin-lərdən FitNest abunəliyi zamanı istifadə edə bilərsiniz.",
        },
        {
          title: "Coin-lərin istifadəsi",
          body: "Coin-lər yalnız FitNest abunəliyinin alınması zamanı istifadə olunur. Coin-lər nağdlaşdırılmır və başqa istifadəçi hesabına köçürülmür.",
        },
        {
          title: "Coin-lərin etibarlılıq müddəti",
          body: "Coin-lərin etibarlılıq müddəti ilk Coin-in qazanıldığı tarixdən etibarən 12 ay hesablanır. Müddəti bitmiş Coin-lər istifadə edilə bilməz.",
        },
        {
          title: "Endirimlər və Coin hesablanması",
          body: "Endirim tətbiq olunan alışlarda Coin hesablanarkən endirimdən sonrakı faktiki ödənilən məbləğ əsas götürülür. Hər faktiki ödənilən 1 AZN üçün 1 Coin hesablanır.",
        },
        {
          title: "Geri qaytarma zamanı Coin-lər",
          body: "Abunəlik geri qaytarıldıqda həmin alış zamanı istifadə edilmiş Coin-lər istifadəçinin balansına geri qaytarılır. Alış üzrə qazanılmış Coin isə balansdan çıxılır.",
        },
        {
          title: "Coin balansı",
          body: "İstifadəçi topladığı Coin-lərin cari balansını FitNest tətbiqində görə bilər. Coin balansı qazanılan və istifadə edilən Coin-lərə uyğun olaraq yenilənir.",
        },
        {
          title: "Coin-lərin köçürülməsi və nağdlaşdırılması",
          body: "Coin-lər yalnız istifadəçinin öz hesabında istifadə edilə bilər. Coin-lərin nağd pula çevrilməsi və başqa hesaba köçürülməsi mümkün deyil.",
        },
        {
          title: "Coin tarixçəsi",
          body: "İstifadəçi tətbiq daxilində Coin tarixçəsinə baxaraq qazandığı və istifadə etdiyi Coin-lər haqqında məlumat əldə edə bilər.",
        },
      ],
    },
  },
  fitMarket: {
    heroTitle: "{n} tərəfdaşda endirim",
    heroDescription: "İdman malları, klinikalar, səyahət. Aktiv FitNest abunəliyini göstər və endirimini al.",
    newBadge: "Yeni",
    discount: "endirim",
    listEmpty: "Uyğun tərəfdaş tapılmadı.",
  },
  centers: {
    eyebrow: "Fitness mərkəzləri",
    heroTitle: "{n} mərkəz  bir abunədə",
    heroDescription:
      "Zallar, hovuzlar, yoqa, pilates studiyaları, boks klubları. Paket səviyyəsinə görə filtrlə, sənə yaxınını tap.",
    found: "Tapıldı: {n}",
    showMap: "Xəritəni göstər",
    mapHintCtrl: "Xəritəni böyütmək üçün Ctrl düyməsini basıb sürüşdür",
    mapHintCommand: "Xəritəni böyütmək üçün ⌘ düyməsini basıb sürüşdür",
    mapHintTouch: "Xəritəni iki barmaqla hərəkət etdir",
    searchPlace: "Məkan axtar",
    cityDistrict: "Şəhər",
    rayon: "Rayon",
    trainingTypes: "Kateqoriya",
    membership: "Abunəlik",
    view: "Görünüş",
    viewBig: "Böyük şəkillərlə",
    viewList: "Sırada iki",
    viewGrid: "Sırada dörd",
    pages: "Səhifələr",
    previousPage: "Əvvəlki səhifə",
    nextPage: "Növbəti səhifə",
    loadMore: "Daha çox",
    allOption: "Hamısı",
    reset: "Sıfırla",
    closeFilters: "Bağla",
    listEmpty: "Uyğun mərkəz tapılmadı.",
    workHours: "İş saatları",
    detailsAria: "detalları",
    detailsSubtitle: "Daha güclü, sağlam və enerjili olmaq üçün ideal məkan.",
    previousImage: "Əvvəlki şəkil",
    nextImage: "Növbəti şəkil",
    aboutGym: "Zal haqqında",
    aboutText:
      "ProFit Club geniş məşq zonaları, yenilənmiş avadanlıqlar və rahat mühit ilə həm yeni başlayanlar, həm də peşəkar idmançılar üçün ideal fitness məkanıdır.",
    amenities: "İmkanlar",
    planServices: "{count} imkan",
    planIncluded: "Daxildir",
    note: "Qeyd",
    equipment: "Avadanlıqlar",
    equipmentText:
      "Kardio trenajorları • Funksional zona • Squat rack • Dumbbell/barbell • Kabel trenajorları • Stretching sahəsi",
    coaches: "Məşqçilər",
    contact: "Əlaqə",
    address: "Ünvan",
    workHoursTitle: "İş saatları",
    map: "Xəritə",
    gymAccess: "Dəstəklənən abunəliklər",
    viewSubscriptions: "Abunəliklərə bax",
    planNotIncluded: "Daxil deyil",
    directions: "Yol tarifi al",
    allPhotos: "Bütün şəkillər ({n})",
    pausePhotos: "Şəkilləri dayandır",
    playPhotos: "Şəkilləri oynat",
    openUntil: "İndi açıqdır, {time}-dək",
    opensAt: "Bağlıdır, açılış: {time}",
    closedNow: "İndi bağlıdır",
    closedDay: "Bağlıdır",
    everyDay: "Hər gün",
    general: "Ümumi",
    women: "Qadınlar",
    men: "Kişilər",
  },
  faq: {
    title: "Tez-tez verilən suallar",
    contactBefore: "Cavabını tapmadın?",
    contactAfter: "ünvanına yaz. Komandamız kömək edəcək.",
    searchPlaceholder: "Sual axtar",
    search: "Axtar",
    categories: "Kateqoriyalar",
    count: "{n} sual",
    other: "Digər suallar",
    empty: "Hələ sual əlavə olunmayıb.",
    emptySearch: "Axtarışa uyğun sual tapılmadı.",
  },
  news: {
    eyebrow: "Xəbərlər",
    title: "FitNest-dən yeniliklər",
    description:
      "Yeni zallar, tətbiq yenilikləri və kommunity tədbirləri. Hamısı burada.",
    backToList: "Bütün xəbərlər",
    ctaTitle: "FitNest ilə məşqə başla",
    ctaDescription: "Bir abunə: {n} fitness mərkəzi.",
    ctaButton: "Tətbiqi endir",
  },
  contact: {
    title: "Sualın var? Buradayıq.",
    description:
      "Dəstək komandamız hər gün 09:00-21:00 arası cavab verir. Adətən 1 iş günü ərzində geri dönürük.",
    emailLabel: "E-poçt",
    addressLabel: "Ünvan",
    address: "Bakı, Azərbaycan",
    hoursLabel: "İş saatları",
    hours: "Hər gün, 09:00-21:00",
    phoneLabel: "Telefon",
    talkTitle: "Danışmaq istəyirsən?",
    callNow: "Zəng et",
    questionTab: "Sualım var",
    partnerTab: "Partnyor olmaq istəyirəm",
    formTitle: "Bizə yaz",
    formSubtitle: "Formanı doldur. Ən qısa zamanda cavablandıraq",
    name: "Ad",
    email: "E-poçt",
    topic: "Mövzu seçin",
    topics: [
      { value: "question", label: "Sual" },
      { value: "support", label: "Dəstək" },
      { value: "partnership", label: "Tərəfdaşlıq" },
      { value: "other", label: "Digər" },
    ],
    message: "“Mesajını bura yaz...”",
    send: "Göndər",
    sending: "Göndərilir...",
    successTitle: "Mesajınız qəbul edildi!",
    success: "Komandamız tezliklə sizinlə əlaqə saxlayacaq.",
    errorTitle: "Mesaj qeydə alınmadı.",
    error: "Xahiş edirik yenidən cəhd edəsiniz",
  },
  corporate: {
    gymsText: "fitness mərkəzi",
    whyTitle: "Bir abunəlik, bütün komanda",
    whyText: "Əməkdaşınız evinə və ya işinə yaxın zalı seçir və məşqə gedir.",
    citiesText: "Partnyor zallarımız olan şəhərlər",
    otherCities: "Digər şəhərlər",
    gymsLink: "Zallara bax",
    networkText: "Trenajor zalları, yoga və pilates studiyaları, hovuzlar və idman mağazaları.",
    networkLabel: "partnyor zal və mağaza",
    title: "Sağlam komanda,\ngüclü şirkət",
    description: "Əməkdaşlarınıza idman üçün bir abunəlik verin.",
    formTitle: "Korporativ təklif alın",
    formSubtitle: "1 iş günü ərzində sizinlə əlaqə saxlayacağıq.",
    name: "Ad",
    company: "Şirkətin adı",
    phone: "+994-xx xxx xx xx",
    email: "E-poçt",
    employees: "Əməkdaş sayı",
    employeeOptions: [
      { value: "1-10", label: "1–10" },
      { value: "11-50", label: "11–50" },
      { value: "51-200", label: "51–200" },
      { value: "200+", label: "200+" },
    ],
    notes: "Sualınız və ya əlavə qeydləriniz....",
    submit: "Təklif alın",
    sending: "Göndərilir...",
    successTitle: "Müraciətiniz qəbul edildi!",
    success: "Komandamız tezliklə sizinlə əlaqə saxlayacaq.",
    errorTitle: "Müraciət qeydə alınmadı.",
    error: "Xahiş edirik yenidən cəhd edəsiniz",
    benefitsTitle: "Şirkətinizə nə qazandırır?",
    benefits: [
      {
        title: "Enerjili komanda",
        text: "Müntəzəm idman edən əməkdaşlar daha məhsuldar və daha az stresli olur.",
      },
      {
        title: "Cəlbedici benefit",
        text: "İstedadları cəlb edin və saxlayın, fitness benefiti ən çox istənilən bonuslardandır.",
      },
      {
        title: "Seçim azadlığı",
        text: "Hər kəs öz qrafikinə və maraqlarına uyğun zalı və məşqi seçir.",
      },
      {
        title: "Sadə təşkilat",
        text: "Zallarla ayrı-ayrı müqavilə bağlamırsınız, hər sualı bir komanda ilə həll edirsiniz.",
      },
    ],
    howTitle: "Necə işləyir?",
    howText: "Müraciətdən ilk məşqə qədər üç addım.",
    steps: [
      {
        title: "Müraciət edin",
        text: "Formanı doldurun, komandamız təklif hazırlasın.",
      },
      {
        title: "Abunəliyi seçin",
        text: "Əməkdaş sayına və büdcəyə uyğun paket.",
      },
      {
        title: "Aktivləşdirin",
        text: "Əməkdaşlar tətbiqi endirir və zala QR kodla daxil olur.",
      },
    ],
  },
  partner: {
    title: "Zalınızı və ya mağazanızı FitNest-ə qoşun",
    description:
      "FitNest istifadəçiləri yaxınlıqdakı fitness mərkəzlərini və FitStore mağazalarını tətbiqdə tapır. Zalınızın boş saatlarını doldurun, mağazanıza yeni alıcılar gətirin.",
    heroCta: "Partnyor ol",
    calculatorTitle: "Qazancınızı hesablayın",
    visitsLabel: "Aylıq FitNest ziyarəti",
    levelLabel: "Zalın səviyyəsi",
    ratePerVisit: "{rate} ₼ / ziyarət",
    bronze: "Bronze",
    silver: "Silver",
    gold: "Gold",
    platinum: "Platinum",
    revenueLabel: "Təxmini aylıq əlavə gəlir",
    whyTitle: "Niyə FitNest partnyoru?",
    reasons: [
      {
        title: "Yeni müştəri axını",
        text: "Minlərlə aktiv istifadəçi zalınızı və ya mağazanızı tətbiqdə görür, reklam xərci olmadan.",
      },
      {
        title: "Risk yoxdur",
        text: "Abunə haqqı və gizli ödəniş yoxdur. Zallar real ziyarətlərə görə qazanır, mağazalar isə FitNest istifadəçilərinə endirim təklif edir.",
      },
      {
        title: "Şəffaf hesabat",
        text: "Partnyor panelində zalınızın hər ziyarəti və hər ödənişi real vaxtda görünür.",
      },
    ],
    formTitle: "Zalınızı və ya mağazanızı qoşmaq üçün müraciət edin",
    formSubtitle: "Komandamız 1 iş günü ərzində əlaqə saxlayacaq.",
    gymName: "Zalın və ya mağazanın adı",
    contactName: "Əlaqədar şəxs",
    phone: "+994-xx xxx xx xx",
    email: "E-poçt",
    activity: "Fəaliyyət növü",
    addActivity: "Əlavə",
    customActivity: "Digər fəaliyyət növü",
    activityOptions: [
      { value: "fitness", label: "Fitness" },
      { value: "yoga", label: "Yoga / pilates" },
      { value: "pool", label: "Hovuz" },
      { value: "martial", label: "Döyüş sənətləri" },
      { value: "store", label: "İdman mağazası" },
      { value: "other", label: "Digər" },
    ],
    submit: "Müraciət göndər",
    sending: "Göndərilir...",
    successTitle: "Müraciətiniz qəbul edildi!",
    success: "Komandamız tezliklə sizinlə əlaqə saxlayacaq.",
    errorTitle: "Müraciət qeydə alınmadı.",
    error: "Xahiş edirik yenidən cəhd edəsiniz",
  },
  about: {
    title: "Azərbaycanın fitness və sağlam\nhəyat ekosistemini qururuq.",
    description:
      "FitNest bir abunə ilə yüzlərlə fitness mərkəzinə çıxış verən mobil platformadır. Məqsədimiz sadədir: idmanı hər kəs üçün əlçatan, çevik və zövqlü etmək.",
    introTitle: "İdmana gedən yolu sadələşdiririk",
    introText: "Hər zala ayrıca yazılmağa ehtiyac yoxdur. Planını seçirsən, sənə yaxın olan zalda məşq edirsən.",
    missionTitle: "Missiyamız",
    missionText:
      "İnsanlarla fitness mərkəzləri arasındakı bütün maneələri aradan qaldırmaq: bir tətbiq, bir abunə, yüzlərlə məkan. Hər kəsin öz ritminə uyğun idman həyatı qura bilməsi üçün texnologiya ilə dəstək olmaq.",
    goalsTitle: "Hədəflərimiz",
    goalsText:
      "Azərbaycanda sağlam həyat axtaran hər kəsin 1 nömrəli platforması olmaq, idman, wellness, məzmun və alış-verişin bir araya gəldiyi ekosistem kimi regionda nümunə göstərilmək.",
    valuesTitle: "Bizi irəli aparan prinsiplər",
    values: [
      {
        title: "İnsan mərkəzli",
        text: "Qərarlarımızı istifadəçinin rahatlığı və real ehtiyacları müəyyən edir.",
      },
      {
        title: "Şəffaflıq",
        text: "Açıq qiymətlər, aydın şərtlər, gizli ödənişsiz abunə modeli.",
      },
      {
        title: "Texnologiya",
        text: "QR giriş, ağıllı kəşfiyyat, rəqəmsal idarəetmə: hamısı bir tətbiqdə.",
      },
      {
        title: "Yerli ekosistem",
        text: "Yerli mərkəzlər, yerli biznes və icma ilə birlikdə böyüyürük.",
      },
    ],
  },
  feedback: {
    title: "Şikayət və təkliflər",
    subtitle: "Nəyi bəyənmədin, nəyi yaxşılaşdıraq? Bizə yaz.",
    requestType: "Müraciət növü",
    complaint: "Şikayət",
    suggestion: "Təklif",
    other: "Digər",
  },
  privacy: {
    title: "Məxfilik siyasəti",
    subtitle:
      "FitNest platformasında şəxsi məlumatların toplanması,\nistifadəsi və qorunması siyasəti.",
    updatedLabel: "Son yenilənmə:",
    empty: "Məxfilik siyasəti hazırda əlçatan deyil.",
  },
  terms: {
    title: "İstifadə şərtləri",
    subtitle:
      "FitNest xidmətlərindən istifadə zamanı qüvvədə olan şərtlər və hüquqi müddəalar. Vebsaytdan və FitNest mobil tətbiqindən istifadə etməklə siz bu şərtləri qəbul etmiş sayılırsınız.",
    updatedLabel: "Son yenilənmə:",
    empty: "İstifadə şərtləri hazırda əlçatan deyil.",
  },
  bmi: {
    heroTitle: "Bədən kütlə indeksi",
    heroDescription: "Çəkinin boyuna uyğun olub-olmadığını yoxla.",
    panelTitle: "Boyunu və çəkini yaz, nəticəni dərhal gör.",
    meaningTitle: "Nəticən nə deməkdir?",
    meaningDescription:
      "Aralıqlar 18 yaşdan yuxarı şəxslər üçündür. Nəticən normadan kənardadırsa, hərəkət və qidalanmadan başla, çəkini tədricən dəyiş.",
    ranges: {
      underweight: "18,5-dən aşağı",
      normal: "18,5–24,9",
      overweight: "25–29,9",
      obesity: "30 və yuxarı",
    },
    limitsTitle: "BMİ nəyi göstərmir?",
    limitsDescription: "BMİ faydalı göstəricidir, amma hər bədəni eyni dəqiqliklə qiymətləndirmir.",
    limits: [
      {
        id: "muscle",
        title: "Əzələ",
        description: "BMİ əzələni yağdan ayırmır. Əzələli insanda nəticə yüksək çıxa bilər.",
      },
      {
        id: "gender",
        title: "Cinsiyyət",
        description: "Eyni BMİ-də qadınların bədənində yağ faizi adətən kişilərdən yüksək olur.",
      },
      {
        id: "age",
        title: "Yaş",
        description: "Yaş artdıqca əzələ azalır, yağ artır. BMİ bunu göstərməyə bilər.",
      },
      {
        id: "pregnancy",
        title: "Hamiləlik",
        description: "Hamiləlikdə çəki təbii olaraq artır. Hamiləlikdən əvvəlki çəkiyə görə hesabla.",
      },
    ],
    age: "Yaş",
    gender: "Cinsiyyət",
    male: "Kişi",
    female: "Qadın",
    noResult: "Nəticəni görmək üçün boyunu və çəkini yaz.",
    facts: "Faktlar və tövsiyələr",
    goalLabel: "Hədəfin (bir neçəsini seçə bilərsən)",
    restingCalories: "Sakit halda gündəlik kalori sərfi",
    kcal: "kkal",
    childNote: "Bu cədvəl böyüklər üçündür. 18 yaşa qədər nəticəni həkim qiymətləndirməlidir.",
    goalsTitle: "Hədəfinə uyğun ilk addımı at",
    goalsDescription: "Hədəfini seç, nömrəni yaz. Məşq, qidalanma və FitNest imkanları barədə sənə zəng edək.",
    goals: [
      {
        id: "muscle",
        title: "Əzələ qazanmaq",
      },
      {
        id: "endurance",
        title: "Dözümlülüyü artırmaq",
      },
      {
        id: "lifestyle",
        title: "Sağlam həyat tərzi",
      },
      {
        id: "shape",
        title: "Formada qalmaq",
      },
      {
        id: "weight-loss",
        title: "Çəki itirmək",
      },
    ],
    phone: "Mobil nömrə",
    phonePlaceholder: "xxxxxxxxx",
    email: "E-poçt (istəyə bağlı)",
    consent:
      "Məlumatlarımın müraciətim üzrə istifadə edilməsinə və FitNest komandasının mənimlə əlaqə saxlamasına razıyam.",
    contactCta: "Mənimlə əlaqə saxlayın",
    contactSuccess: "Komandamız tezliklə sizinlə əlaqə saxlayacaq.",
    contactSuccessTitle: "Müraciətiniz qəbul edildi!",
    contactErrorTitle: "Müraciət qeydə alınmadı.",
    contactError: "Xahiş edirik yenidən cəhd edəsiniz",
    contactSending: "Göndərilir...",
    privacy: "Məxfilik siyasəti",
    phoneError: "Düzgün mobil nömrə daxil edin",
    emailError: "Düzgün email ünvanı daxil edin",
    metricsError: "Əvvəlcə yuxarıda boyunu və çəkini yaz.",
    goalError: "Hədəf seç.",
    consentError: "Razılığı təsdiqlə.",
    metaMessages: {
      underweight: "Çəkin boyuna görə azdır. Güc məşqi və kifayət qədər qida kömək edə bilər.",
      normal: "Çəkin normadadır. Müntəzəm məşqlə bu formanı qoru.",
      overweight: "Hər gün bir az çox hərəkət və ölçülü qidalanma yaxşı başlanğıcdır.",
      obesity: "Məşqə başlamazdan əvvəl həkimlə məsləhətləş.",
    },
    infoItems: [
      {
        id: "formula",
        title: "BMİ necə hesablanır?",
        description: "Çəki (kq) boyun kvadratına (m²) bölünür. Məsələn, 70 kq və 175 sm üçün: 70 / (1,75 × 1,75) = 22,9.",
      },
      {
        id: "risks",
        title: "Yüksək BMİ nə üçün risklidir?",
        description: "Ürək-damar xəstəlikləri, 2-ci tip diabet və yüksək təzyiq riski artır. BMİ diaqnoz deyil: narahatsansa, həkimə müraciət et.",
      },
      {
        id: "activity",
        title: "Həftədə nə qədər hərəkət etməliyəm?",
        description: "Böyüklərə həftədə ən azı 150 dəqiqə orta templi hərəkət və 2 gün güc məşqi tövsiyə olunur.",
      },
      {
        id: "nutrition",
        title: "Qidalanmada nəyə diqqət edim?",
        description: "Zülal, karbohidrat və yağı balansda saxla, tərəvəzi artır, şəkəri azalt. Kəskin pəhrizdən sonra çəki çox vaxt geri qayıdır.",
      },
    ],
  },
  forms: {
    tooShort: "Ən azı 2 simvol yazın",
    tooLong: "Ən çox {max} simvol yazın",
    phone: "Düzgün telefon nömrəsi yazın",
    email: "Düzgün e-poçt ünvanı yazın",
    choose: "Birini seçin",
    limitTitle: "Çox sayda müraciət göndərildi.",
    limit: "Bir az gözləyin və yenidən cəhd edin.",
  },
  links: {
    title: "Tətbiqi yüklə və ya bizə yaz",
    text: "FitNest tətbiqi App Store və Google Play-də. Sualın varsa, WhatsApp-da yaz.",
  },
  status: {
    notFoundTitle: "Səhifə tapılmadı",
    home: "Ana səhifə",
    errorTitle: "Səhifə açılmadı",
    errorText: "Bir az sonra yenidən yoxlayın.",
    retry: "Yenidən yoxla",
  },
  payment: {
    success: "Ödənişiniz uğurla tamamlandı",
    failed: "Ödənişiniz uğursuz oldu",
    paymentMethod: "Ödəniş üsulu",
    date: "Tarix",
    status: "Status",
    successStatus: "Uğurlu",
    failedStatus: "Uğursuz",
  },
};

const en: Messages = {
  ...az,
  nav: {
    payment: "Payment",
    allPayments: "All payment options",
    hallsHint: "Find a gym near you",
    fitStoreHint: "Discounts at partner stores",
    aboutHint: "What FitNest is and what we aim for",
    corporate: "Corporate partnership",
    contactHint: "Send us your question",
    halls: "Fitness centers",
    plans: "Plans",
    market: "Fit Market",
    faq: "FAQ",
    bmi: "BMI",
    login: "Sign in",
    signup: "Sign up",
    howItWorks: "How it works",
    business: "Business",
    downloadApp: "Download app",
    partners: "Our partners",
    toggleTheme: "Toggle light/dark mode",
  },
  cookies: {
    title: "Cookie settings",
    text: "We would like to use statistics cookies to improve the site.",
    allow: "Allow",
    decline: "Decline",
    manage: "Settings",
    close: "Close",
    alwaysOn: "Always on",
    necessary: "Necessary cookies",
    necessaryText: "They remember your language, light or dark mode, and your cookie choice. The site does not work properly without them.",
    statistics: "Statistics cookies",
    statisticsText: "Google Analytics and Yandex Metrica record the pages opened, clicks, and movements on the page.",
    confirm: "Save my choice",
    allowAll: "Allow all",
  },
  footer: {
    privacy: "Privacy policy",
    terms: "Terms of use",
    feedback: "Feedback",
    contact: "Contact",
    tagline:
      "One subscription. Access to hundreds of fitness centers. Azerbaijan's fitness and healthy living ecosystem.",
    platform: "Platform",
    company: "About us",
    partnership: "Partnership",
    howItWorks: "How it works",
    halls: "Fitness centers",
    plans: "Plans",
    fitStore: "FitStore",
    bmi: "BMI",
    about: "Who we are",
    news: "News",
    corporate: "Corporate partnership",
    becomePartner: "Become a partner",
    faq: "FAQ",
    copyright: "© 2026 FitNest",
  },
  home: {
    ...az.home,
    heroTitle: "One subscription: every way to live active",
    heroDescription:
      "Download FitNest, pick a plan, and enter {n} fitness\ncenters with a QR code. Gyms, pools, yoga studios:\nall in one app.",
    heroLine1Before: "One",
    heroLine1Accent: "plan",
    heroLine2: "Every way to live",
    heroLine3: "an active life.",
    viewPackages: "View plans",
    heroGyms: "Fitness centers",
    heroTrainers: "Trainers",
    heroPlatinum: "Platinum gyms",
    heroPlans: "Plan levels",
    heroPause: "Pause video",
    heroPlay: "Play video",
    downloadTitle: "Get FitNest on your phone",
    downloadDescription: "Choose a plan, pay and enter the gym with a QR code.",
    downloadClose: "Close",
    qrDownloadTitle: "Scan the QR code",
    qrDownloadSubtitle: "Scan with your camera, open the app",
    packageTiers: "Bronze · Silver · Gold · Platinum",
    packageLevelsLabel: "4 plan levels",
    qrSuccessTitle: "QR check-in successful",
    qrSuccessMeta: "Dream Body Pilates · 18:04",
    activePackage: "ACTIVE PLAN",
    goldLabel: "Gold",
    visitsPerMonth: "12 visits / month",
    visitsUsed: "7 visits used",
    stats: [
      { value: "{n}", label: "Fitness centers\nin one network" },
      { value: "45", label: "Platinum-level\npremium venues" },
      { value: "12", label: "Visits each month,\nany center" },
      { value: "4", label: "Plan levels\nBronze     Platinum" },
    ],
    howTitle: "Four simple steps. You're ready to train.",
    howEyebrow: "How it works",
    trustedBy: "Trusted by {n} partners",
    howHeading: "Four simple steps.\nYou're ready to train.",
    howItems: [
      { step: "Step one", title: "Download the app", tag: "App Store and Google Play" },
      { step: "Step two", title: "Choose your plan", tag: "Bronze to Platinum" },
      { step: "Step three", title: "Find your place", tag: "Closest to you" },
      { step: "Step four", title: "Enter with QR", tag: "No card needed" },
    ],
    howQrChips: ["Scan", "Access confirmed", "Start training"],
    whyEyebrow: "Why one subscription?",
    whyHeading: "Don't stay tied to one gym.\nChoose your own rhythm.",
    whySubtitle: "Train on your own schedule, with flexible\n1, 3, 6 or 12 month options.",
    whyCards: [
      { title: "Fast QR check-in", desc: "No physical membership card. Open the app and scan." },
      { title: "{n} fitness centers", desc: "Don't adapt to one gym's schedule. Pick the venue that suits you on your plan." },
      { title: "A center near you", desc: "Wherever you are, choose the closest one." },
      { title: "Many activities", desc: "Gym, pool, yoga, pilates and more." },
    ],
    gymsEyebrow: "Gyms",
    gymsHeading: "The city's best venues.",
    allGyms: "All gyms",
    subscriptionTitle: "Subscription",
    subscriptionHeading: "Choose the plan that matches your goals",
    subscriptionDescription:
      "for a healthier, balanced and more active lifestyle.",
    viewPlans: "View plans",
    plansEyebrow: "Plans",
    plansHeading: "12 visits a month.\nYou pick the gym.",
    monthShort: "mo",
    mostPopular: "Most popular",
    bestValue: "Best value",
    selectPackage: "Choose plan",
    savingsLabel: "saved",
    planFeatures: {
      bronze: [
        "12 visits / month",
        "19 Bronze-level gyms",
        "Group classes",
        "Activity tracking in the app",
      ],
      silver: [
        "12 visits / month",
        "Silver and Bronze gyms",
        "Group classes",
        "Activity tracking in the app",
      ],
      gold: [
        "12 visits / month",
        "Gold and lower-level gyms",
        "Group classes",
        "Activity tracking in the app",
      ],
      platinum: [
        "12 visits / month",
        "Gyms at every level",
        "Group classes",
        "Activity tracking in the app",
      ],
    },
    paymentEyebrow: "Flexible payment options",
    paymentHeading: "Pay with an ABB card",
    paymentSubtitle: "Use debit and installment cards",
    details: "Learn more",
    mobileTitle: "Mobile FitNest",
    mobileHeading: "Get one step closer to a healthier lifestyle",
    mobileDescription:
      "to keep your body, mindset and motivation in balance.",
    appEyebrow: "FitNest app",
    appHeading: "Move, explore -\nlive with FitNest",
    appDescription:
      "From fitness to yoga and pilates, swimming to wellness: everything you need for an active life in one app.",
    appFeatures: [
      {
        title: "Find your place",
        desc: "Choose among {n} centers by activity type, distance, and membership.",
      },
      {
        title: "Easy QR check-in",
        desc: "Skip the queue, scan the code, and start training.",
      },
      {
        title: "Discover FitStore deals",
        desc: "Get sports nutrition, apparel, and accessories from partner stores at special discounts.",
      },
      {
        title: "Track your results",
        desc: "Check your visits, activity, and remaining usage limits anytime.",
      },
    ],
    ecoEyebrow: "Grow with us",
    ecoHeading: "Find your place in the FitNest ecosystem.",
    corporateTitle: "Corporate clients",
    corporateDesc:
      "Give your team a fitness and wellness benefit. Flexible solutions, simple management, happier people.",
    corporateCta: "Get a corporate offer",
    partnerTitle: "Fitness centers",
    partnerDesc:
      "Join the FitNest network. Gain new members, fill more slots, grow revenue.",
    partnerCta: "Become a partner",
    storeEyebrow: "FitStore",
    storeHeading: "We're here after the workout too.",
    storeDescription:
      "FitStore is the sports and wellness shop inside the FitNest app. Browse partner offers and order at a discount.",
    storeCta: "Explore FitStore",
    storeItems: [
      { title: "Protein and supplements", subtitle: "Up to 5% off" },
      { title: "Sportswear", subtitle: "Partner stores" },
      { title: "Accessories and gear", subtitle: "Selected offers" },
    ],
    bmiEyebrow: "BMI",
    bmiHeading: "Learn your\nbody mass index.",
    bmiDescription:
      "Enter your height and weight, calculate BMI, and get context on your result.",
    heightLabel: "Height",
    weightLabel: "Weight",
    bmiHealthyWeight: "Healthy weight for your height",
    bmiLow: "Underweight",
    bmiNormal: "Normal",
    bmiOver: "Overweight",
    bmiObese: "Obese",
    monthlyPlan: "month plan",
    trialPlan: "Trial plan",
    entry: "entries",
    unlimitedEntry: "unlimited entries",
    oldPrice: "Old price",
    features: "plan features",
    gymEntryCount: "Gym entries",
    freezeDays: "days freeze",
    carouselAria: "Subscription plans carousel",
    planAria: "subscription plan",
  },
  offers: {
    ...az.offers,
    eyebrow: "Plans",
    heroTitle: "12 visits a month.\nYou pick the gym.",
    heroDescription:
      "Start with Bronze. Open every gym door with Platinum.",
    months: "mo",
    whatAwaits: "plans: what is included?",
    includedGyms: "Gyms included in package",
    appHeading: "Take one step closer to healthy living",
    appDescription: "to keep your body, mind, and motivation in balance.",
    benefits: [
      { label: "Gym entry count", value: "16" },
      { label: "Personal accident cover", checked: true },
      { label: "Sport stores", value: "10% discount" },
      { label: "Supplement stores", value: "10% discount" },
      { label: "Cosmetology", value: "10% discount" },
      { label: "Workout programs", checked: true },
      { label: "Diet program", checked: true },
      { label: "Tour package discount", checked: true },
      { label: "Spa and pool access", checked: true },
      { label: "Nutritionist session", value: "once per month" },
      { label: "Coach consultation", value: "3 times per month" },
    ],
    moreFeatures: "{n} more benefits",
    lessFeatures: "Show less",
    faq: {
      title: "Frequently asked questions",
      description: "What to know about plans and payment.",
      contact: "Contact us",
      items: [
        {
          question: "How do I get a subscription?",
          answer:
            "Open “Subscription” in the FitNest app, choose your plan and pay. The plan becomes active right after payment.",
        },
        {
          question: "How do the plans differ?",
          answer:
            "By the number of gyms, the services and the partner discounts. Each higher plan also includes the gyms and services of the plans below it.",
        },
        {
          question: "What does the number of visits mean?",
          answer:
            "It is your total visit limit across all gyms in your plan. Use your visits at one gym or at different ones.",
        },
        {
          question: "How can I pay?",
          answer:
            "By bank card, Apple Pay or Google Pay.",
        },
        {
          question: "Can I change my plan?",
          answer:
            "Yes, once you have used all the visits on your current plan. Tap “Change subscription” in the app.",
        },
        {
          question: "Does my subscription renew automatically?",
          answer:
            "Only if you turned on auto-renewal for a 1-month subscription. You can turn it off on the active subscription screen.",
        },
        {
          question: "Can I cancel my subscription?",
          answer:
            "No, a purchased subscription cannot be cancelled. You can turn off auto-renewal.",
        },
      ],
    },
    ctaTitle: "Chose a plan? Activate it in the app.",
    ctaDescription:
      "Subscriptions are purchased only in the FitNest app. Download it, pick your plan, and start your first workout today.",
  },
  hemreylik: {
    title: "Solidarity discounts",
    subtitle: "Get 3, 6 and 12 month memberships\nat the Solidarity price.",
    termsTitle: "Campaign terms",
    termsDescription: "Save up to 50% on 3, 6 and 12 month memberships!",
    discounts: [
      { months: "3", text: "months - ", percent: "20% off", price: "Platinum • 480 AZN instead of 600 AZN" },
      { months: "6", text: "months - ", percent: "25% off", price: "Platinum • 913.50 AZN instead of 1,218 AZN" },
      { months: "12", text: "months - ", percent: "50% off", price: "Platinum • 1,200 AZN instead of 2,400 AZN" },
    ],
    period: {
      title: "Valid from 1 to 31 December.",
      description: "Until 31 December 23:59, Baku time",
    },
    rules: [
      { title: "Each user", description: "can use the offer once." },
      { title: "1 month membership", description: "is not part of the campaign." },
      { title: "The discount", description: "is applied automatically." },
      { title: "FitCoin", description: "applies to the discounted amount." },
    ],
    slides: {
      bolOdeTitle: "Don't split your workout,\n**SPLIT** the payment",
      bolOdeSubtitle: "Pay for your FitNest membership in parts with Birbank “Böl ödə”",
      abbTitle: "Buy now, pay later with ABB",
      abbSubtitle: "Valid for 3, 6 and 12 month memberships.",
      cardTitle: "Pay with Birbank debit and installment cards",
    },
    tabs: {
      hemreylik: "Solidarity discounts",
      bolOde: "Birbank Böl-Ödə",
      abb: "Buy now, pay later with ABB",
      card: "Birbank debit and installment cards",
    },
  },
  paymentOptions: {
    ...az.paymentOptions,
    eyebrow: "Special payment options",
    listDescription: "Pay for your subscription at once, in installments or with Coin.",
    otherTitle: "Other ways to pay",
    stepsTitle: "How do you pay?",
    stepsDescription: "Get your subscription in installments in three steps.",
    calculator: {
      plan: "Subscription plan",
      payments: "{n} equal payments",
      total: "Total",
      basis: "Based on the {n}-month subscription price",
    },
    birbankTitle: "Pay with a Birbank card",
    birbankDescription:
      "Get your FitNest subscription with Birbank debit and installment cards, or with “Böl ödə”.",
    abbTitle: "Pay with an ABB card",
    abbDescription:
      "Get your FitNest subscription with ABB debit and installment cards, or with “Buy now, pay later”.",
    coinEyebrow: "FitNest Coin",
    coinTitle: "Earn Coin and get\nmore out of it",
    coinDescription:
      "Stay active on FitNest, earn Coin, and use it for special perks, discounts, and partner offers.",
    bobTitle: "Pay with a Bank of Baku card",
    bobDescription:
      "Get your FitNest subscription in installments with Bank of Baku cards and keep your healthy routine going.",
    zeroPercent: "0%",
    commission: "commission",
    upTo12Months: "Up to 12 months",
    installment: "installment option",
    learnMore: "Learn more",
    abbDetail: {
      ...az.paymentOptions.abbDetail,
      back: "Special offers",
      howTitle: "Cards",
      howDescription:
        "ABB cardholders can get a FitNest subscription with installment payments. Split the payment more easily and keep training.",
      steps: [
        {
          title: "Choose a plan",
          description: "Pick the FitNest subscription that fits you.",
        },
        {
          title: "Choose an ABB card",
          description: "Use your ABB card\nat checkout.",
        },
        {
          title: "Pay in installments",
          description: "Split it over your chosen term and start training.",
        },
      ],
      termsTitle: "Installment terms",
      termsDescription:
        "You can get a FitNest subscription with the installment terms below, commission-free.",
      periodColumn: "Installment term",
      commissionColumn: "Commission",
      planTitle: "Buy now, pay later",
      planDescription: "Your exact limit and term depend on the result of your application.",
      planFacts: [
        { label: "Amount", value: "100–5000 ₼" },
        { label: "Term", value: "Up to 24 months" },
        { label: "Annual interest", value: "None for customers" },
        { label: "APR", value: "0% – 30.23%" },
      ],
      planNotes: ["No guarantor or collateral"],
      planListTitle: "Payment plan",
      planItems: [
        { title: "Every 2 weeks", description: "More often, in smaller parts" },
        { title: "Once a month", description: "Easy monthly payment" },
      ],
    },
    birbankDetail: {
      back: "Special offers",
      howTitle: "Cards",
      howDescription:
        "Birkart holders can get a FitNest subscription with installment payments. Split the payment more easily and keep training.",
      steps: [
        {
          title: "Choose a plan",
          description: "Pick the FitNest subscription that fits you.",
        },
        {
          title: "Choose a Birbank card",
          description: "Use your Birbank card\nat checkout.",
        },
        {
          title: "Pay in installments",
          description: "Split it over your chosen term and start training.",
        },
      ],
      termsTitle: "Installment terms",
      termsDescription:
        "You can get a FitNest subscription with the installment terms below, commission-free.",
      periodColumn: "Installment term",
      commissionColumn: "Commission",
      planTitle: "Böl-Ödə",
      planDescription: "Get your subscription right away and pay in 4 equal parts over 2 months.",
      planFacts: [
        { label: "Limit", value: "50-400 ₼" },
        { label: "Payment", value: "4 parts" },
        { label: "Term", value: "2 months" },
        { label: "Interest", value: "0%" },
      ],
      planNotes: [
        "No interest or commission if you pay on time.",
        "You don't need money on your card.",
      ],
      planListTitle: "Who can apply",
      planItems: [
        "Age 18–67",
        "Official income",
        "At least 3 months at your current job (not required for pensioners)",
        "FIN code and a mobile number registered with Birbank",
      ],
    },
    bobDetail: {
      ...az.paymentOptions.bobDetail,
      back: "Special offers",
      howTitle: "Cards",
      howDescription:
        "Bank of Baku cardholders can get a FitNest subscription with installment payments. Split the payment more easily and keep training.",
      steps: [
        {
          title: "Choose a plan",
          description: "Pick the FitNest subscription that fits you.",
        },
        {
          title: "Choose a Bank of Baku card",
          description: "Use your Bank of Baku card\nat checkout.",
        },
        {
          title: "Pay in installments",
          description: "Split it over your chosen term and start training.",
        },
      ],
      termsTitle: "Installment terms",
      termsDescription:
        "You can get a FitNest subscription with the installment terms below, commission-free.",
      periodColumn: "Installment term",
      commissionColumn: "Commission",
    },
    coinDetail: {
      ...az.paymentOptions.coinDetail,
      back: "Special offers",
      calcTitle: "What are your Coins worth?",
      calcDescription: "Choose how many Coins you have and see how much less you pay for a subscription.",
      facts: [
        { value: "50 Coin", label: "as a gift when you sign up" },
        { value: "1 ₼ = 1 Coin", label: "for every manat you actually pay" },
        { value: "12 months", label: "valid from your first Coin" },
      ],
      rulesTitle: "Coin rules",
      sections: [
        {
          title: "General terms",
          body: "FitNest Coin lets users earn Coin for activity on the platform and use it when buying a subscription. The Coin system supports staying more active on FitNest and getting more from the platform.",
        },
        {
          title: "How Coin is calculated",
          body: "New users receive 50 Coin as a gift. After discounts are applied, 1 Coin is earned for every 1 AZN actually paid.",
        },
        {
          title: "Coin value",
          body: "20 Coin = 1 AZN. You can use the Coin you collect when paying for a FitNest subscription.",
        },
        {
          title: "Using Coin",
          body: "Coin can only be used when buying a FitNest subscription. Coin cannot be cashed out or transferred to another user account.",
        },
        {
          title: "Coin validity period",
          body: "Coin is valid for 12 months from the date the first Coin is earned. Expired Coin cannot be used.",
        },
        {
          title: "Discounts and Coin calculation",
          body: "When a purchase has a discount, Coin is calculated from the amount actually paid after the discount. 1 Coin is granted for every 1 AZN actually paid.",
        },
        {
          title: "Coin on refunds",
          body: "If a subscription is refunded, Coin spent on that purchase is returned to the user's balance. Coin earned from that purchase is deducted from the balance.",
        },
        {
          title: "Coin balance",
          body: "Users can see their current Coin balance in the FitNest app. The balance updates based on Coin earned and spent.",
        },
        {
          title: "Transferring and cashing out Coin",
          body: "Coin can only be used on the user's own account. Coin cannot be converted to cash or transferred to another account.",
        },
        {
          title: "Coin history",
          body: "In the app, users can open Coin history to see Coin they have earned and used.",
        },
      ],
    },
  },
  fitMarket: {
    heroTitle: "Discounts at {n} partners",
    heroDescription: "Sports shops, clinics, travel. Show your active FitNest subscription and get your discount.",
    newBadge: "New",
    discount: "discount",
    listEmpty: "No matching partner found.",
  },
  centers: {
    ...az.centers,
    eyebrow: "Fitness centers",
    heroTitle: "{n} centers in one subscription",
    heroDescription:
      "Gyms, pools, yoga and pilates studios, boxing clubs. Filter by plan level and find what’s near you.",
    found: "Found: {n}",
    showMap: "Show the map",
    mapHintCtrl: "Hold Ctrl and scroll to zoom the map",
    mapHintCommand: "Hold ⌘ and scroll to zoom the map",
    mapHintTouch: "Use two fingers to move the map",
    searchPlace: "Search location",
    cityDistrict: "City",
    rayon: "District",
    trainingTypes: "Category",
    membership: "Membership",
    view: "View",
    viewBig: "Large photos",
    viewList: "Two in a row",
    viewGrid: "Four in a row",
    pages: "Pages",
    previousPage: "Previous page",
    nextPage: "Next page",
    loadMore: "Load more",
    allOption: "All",
    reset: "Reset",
    closeFilters: "Close",
    listEmpty: "No matching centers found.",
    workHours: "Working hours",
    detailsAria: "details",
    detailsSubtitle:
      "An ideal place to become stronger, healthier, and more energetic.",
    previousImage: "Previous image",
    nextImage: "Next image",
    aboutGym: "About the gym",
    aboutText:
      "ProFit Club offers wide workout zones, modern equipment, and a comfortable environment for all levels.",
    amenities: "Amenities",
    planServices: "{count} amenities",
    planIncluded: "Included",
    note: "Note",
    equipment: "Equipment",
    equipmentText:
      "Cardio machines • Functional zone • Squat rack • Dumbbells/barbells • Cable machines • Stretching area",
    coaches: "Coaches",
    contact: "Contact",
    address: "Address",
    workHoursTitle: "Working hours",
    map: "Map",
    gymAccess: "Supported subscriptions",
    viewSubscriptions: "View subscriptions",
    planNotIncluded: "Not included",
    directions: "Get directions",
    allPhotos: "All photos ({n})",
    pausePhotos: "Pause photos",
    playPhotos: "Play photos",
    openUntil: "Open now, until {time}",
    opensAt: "Closed, opens at {time}",
    closedNow: "Closed now",
    closedDay: "Closed",
    everyDay: "Every day",
    general: "General",
    women: "Women",
    men: "Men",
  },
  faq: {
    title: "Frequently asked questions",
    contactBefore: "Didn't find an answer?",
    contactAfter: "write to this address. Our team will help.",
    searchPlaceholder: "Search questions",
    search: "Search",
    categories: "Categories",
    count: "Questions: {n}",
    other: "Other questions",
    empty: "No questions have been added yet.",
    emptySearch: "No questions match your search.",
  },
  news: {
    eyebrow: "News",
    title: "What's new at FitNest",
    description:
      "New gyms, app updates and community events, all in one place.",
    backToList: "All news",
    ctaTitle: "Start training with FitNest",
    ctaDescription: "One subscription: {n} fitness centers.",
    ctaButton: "Download the app",
  },
  contact: {
    title: "Have a question? We're here.",
    description:
      "Our support team replies every day from 09:00 to 21:00. We usually get back within 1 business day.",
    emailLabel: "Email",
    addressLabel: "Address",
    address: "Baku, Azerbaijan",
    hoursLabel: "Working hours",
    hours: "Every day, 09:00–21:00",
    phoneLabel: "Phone",
    talkTitle: "Prefer to talk?",
    callNow: "Call now",
    questionTab: "I have a question",
    partnerTab: "I want to become a partner",
    formTitle: "Write to us",
    formSubtitle: "Fill in the form. We'll reply as soon as we can",
    name: "Name",
    email: "Email",
    topic: "Choose a topic",
    topics: [
      { value: "question", label: "Question" },
      { value: "support", label: "Support" },
      { value: "partnership", label: "Partnership" },
      { value: "other", label: "Other" },
    ],
    message: "“Write your message here...”",
    send: "Send",
    sending: "Sending...",
    successTitle: "Your message was accepted!",
    success: "Our team will contact you shortly.",
    errorTitle: "The message was not saved.",
    error: "Please try again",
  },
  corporate: {
    gymsText: "fitness centers",
    whyTitle: "One subscription, the whole team",
    whyText: "Your employee picks a gym close to home or work and goes to train.",
    citiesText: "Cities with our partner gyms",
    otherCities: "Other cities",
    gymsLink: "See the gyms",
    networkText: "Gyms, yoga and pilates studios, pools and sports shops.",
    networkLabel: "partner gyms and stores",
    title: "A healthy team,\na stronger company",
    description: "Give your team one subscription for sport.",
    formTitle: "Get a corporate offer",
    formSubtitle: "We'll get in touch within 1 business day.",
    name: "Name",
    company: "Company name",
    phone: "+994-xx xxx xx xx",
    email: "Email",
    employees: "Number of employees",
    employeeOptions: [
      { value: "1-10", label: "1–10" },
      { value: "11-50", label: "11–50" },
      { value: "51-200", label: "51–200" },
      { value: "200+", label: "200+" },
    ],
    notes: "Your question or additional notes....",
    submit: "Get an offer",
    sending: "Sending...",
    successTitle: "Your request was accepted!",
    success: "Our team will contact you shortly.",
    errorTitle: "The request was not saved.",
    error: "Please try again",
    benefitsTitle: "What does your company gain?",
    benefits: [
      {
        title: "An energized team",
        text: "Employees who train regularly are more productive and less stressed.",
      },
      {
        title: "A compelling benefit",
        text: "Attract and keep talent, a fitness benefit is one of the most wanted perks.",
      },
      {
        title: "Freedom to choose",
        text: "Everyone picks the gym and the workout that suit their schedule and interests.",
      },
      {
        title: "Simple to run",
        text: "You don't sign a contract with each gym, one team handles every question.",
      },
    ],
    howTitle: "How it works",
    howText: "Three steps from the form to the first workout.",
    steps: [
      {
        title: "Apply",
        text: "Fill in the form and our team will prepare an offer.",
      },
      {
        title: "Choose a plan",
        text: "A package that fits your headcount and budget.",
      },
      {
        title: "Activate",
        text: "Employees download the app and enter the gym with a QR code.",
      },
    ],
  },
  partner: {
    title: "Connect your gym or store to FitNest",
    description:
      "FitNest users find nearby fitness centers and FitStore shops in the app. Fill the empty hours of your gym, bring new buyers to your store.",
    heroCta: "Become a partner",
    calculatorTitle: "Calculate your earnings",
    visitsLabel: "Monthly FitNest visits",
    levelLabel: "Gym level",
    ratePerVisit: "{rate} ₼ / visit",
    bronze: "Bronze",
    silver: "Silver",
    gold: "Gold",
    platinum: "Platinum",
    revenueLabel: "Estimated extra monthly revenue",
    whyTitle: "Why partner with FitNest?",
    reasons: [
      {
        title: "New customer flow",
        text: "Thousands of active users see your gym or store in the app, with no ad spend.",
      },
      {
        title: "No risk",
        text: "No membership fee, no hidden charges. Gyms earn from real visits, stores offer a discount to FitNest users.",
      },
      {
        title: "Transparent reporting",
        text: "Every visit and payment of your gym is visible in real time on the partner panel.",
      },
    ],
    formTitle: "Apply to connect your gym or store",
    formSubtitle: "Our team will get in touch within 1 business day.",
    gymName: "Gym or store name",
    contactName: "Contact person",
    phone: "+994-xx xxx xx xx",
    email: "Email",
    activity: "Activity type",
    addActivity: "Add",
    customActivity: "Other activity",
    activityOptions: [
      { value: "fitness", label: "Fitness" },
      { value: "yoga", label: "Yoga / pilates" },
      { value: "pool", label: "Pool" },
      { value: "martial", label: "Martial arts" },
      { value: "store", label: "Sports store" },
      { value: "other", label: "Other" },
    ],
    submit: "Send application",
    sending: "Sending...",
    successTitle: "Your request was accepted!",
    success: "Our team will contact you shortly.",
    errorTitle: "The request was not saved.",
    error: "Please try again",
  },
  about: {
    title: "We're building Azerbaijan's fitness\nand healthy living ecosystem.",
    description:
      "FitNest is a mobile platform that gives access to hundreds of fitness centers with one subscription. Our goal is simple: make sport accessible, flexible, and enjoyable for everyone.",
    introTitle: "We make it easier to train",
    introText: "You no longer need a separate membership for every gym. Choose a plan and train at the one near you.",
    missionTitle: "Our mission",
    missionText:
      "Remove every barrier between people and fitness centers: one app, one subscription, hundreds of venues. Use technology so everyone can build a training life that matches their own rhythm.",
    goalsTitle: "Our goals",
    goalsText:
      "Become the number-one platform for anyone in Azerbaijan looking for a healthier life, a regional example where sport, wellness, content, and shopping come together as one ecosystem.",
    valuesTitle: "The principles that move us forward",
    values: [
      {
        title: "Human-centered",
        text: "User comfort and real needs shape every decision we make.",
      },
      {
        title: "Transparency",
        text: "Open prices, clear terms, and a subscription model with no hidden fees.",
      },
      {
        title: "Technology",
        text: "QR access, smart discovery, and digital management: all in one app.",
      },
      {
        title: "Local ecosystem",
        text: "We grow together with local centers, local businesses, and the community.",
      },
    ],
  },
  feedback: {
    title: "Complaints and suggestions",
    subtitle: "What went wrong, or what can we do better? Write to us.",
    requestType: "Request type",
    complaint: "Complaint",
    suggestion: "Suggestion",
    other: "Other",
  },
  privacy: {
    title: "Privacy policy",
    subtitle:
      "The policy for collecting, using, and protecting\npersonal data on the FitNest platform.",
    updatedLabel: "Last updated:",
    empty: "The privacy policy is not available right now.",
  },
  terms: {
    title: "Terms of use",
    subtitle:
      "Terms and legal provisions that apply when using FitNest services. By using the website and the FitNest mobile app, you are deemed to have accepted these terms.",
    updatedLabel: "Last updated:",
    empty: "The terms of use are not available right now.",
  },
  bmi: {
    ...az.bmi,
    heroTitle: "Body mass index",
    heroDescription: "Check whether your weight suits your height.",
    panelTitle: "Enter your height and weight to see your result right away.",
    meaningTitle: "What does your result mean?",
    meaningDescription:
      "These ranges are for adults over 18. If your result is outside the normal range, start with movement and nutrition, and change your weight gradually.",
    ranges: {
      underweight: "Below 18.5",
      normal: "18.5–24.9",
      overweight: "25–29.9",
      obesity: "30 and above",
    },
    limitsTitle: "What doesn’t BMI show?",
    limitsDescription: "BMI is a useful guide, but it does not fit every body equally well.",
    limits: [
      {
        id: "muscle",
        title: "Muscle",
        description: "BMI cannot tell muscle from fat, so a muscular person may get a high result.",
      },
      {
        id: "gender",
        title: "Gender",
        description: "At the same BMI, women usually have a higher share of body fat than men.",
      },
      {
        id: "age",
        title: "Age",
        description: "With age, muscle goes down and fat goes up. BMI may not show this.",
      },
      {
        id: "pregnancy",
        title: "Pregnancy",
        description: "Weight naturally goes up during pregnancy. Use your weight from before it.",
      },
    ],
    age: "Age",
    gender: "Gender",
    male: "Male",
    female: "Female",
    noResult: "Enter your height and weight to see the result.",
    facts: "Facts and recommendations",
    goalLabel: "Your goal (you can choose several)",
    restingCalories: "Calories burned at rest per day",
    kcal: "kcal",
    childNote: "These ranges are for adults. Under 18, a doctor should assess the result.",
    goalsTitle: "Take the first step toward your goal",
    goalsDescription: "Choose your goal and leave your number. We will call you about training, nutrition and FitNest options.",
    goals: [
      {
        id: "muscle",
        title: "Build muscle",
      },
      {
        id: "endurance",
        title: "Improve endurance",
      },
      {
        id: "lifestyle",
        title: "Healthy lifestyle",
      },
      {
        id: "shape",
        title: "Stay in shape",
      },
      {
        id: "weight-loss",
        title: "Lose weight",
      },
    ],
    phone: "Mobile number",
    phonePlaceholder: "xxxxxxxxx",
    email: "Email (optional)",
    consent:
      "I agree that my data may be used for this request and that the FitNest team may contact me.",
    contactCta: "Contact me",
    contactSuccess: "Our team will contact you shortly.",
    contactSuccessTitle: "Your request was accepted!",
    contactErrorTitle: "The request was not saved.",
    contactError: "Please try again",
    contactSending: "Sending...",
    privacy: "Privacy policy",
    phoneError: "Enter a valid mobile number",
    emailError: "Enter a valid email address",
    metricsError: "First enter your height and weight above.",
    goalError: "Choose a goal.",
    consentError: "Please accept the consent.",
    metaMessages: {
      underweight: "Your weight is low for your height. Strength training and enough food can help.",
      normal: "Your weight is in the normal range. Keep it up with regular training.",
      overweight: "A little more movement each day and balanced portions are a good start.",
      obesity: "Talk to a doctor before you start training.",
    },
    infoItems: [
      {
        id: "formula",
        title: "How is BMI calculated?",
        description: "Your weight (kg) is divided by your height squared (m²). For example, for 70 kg and 175 cm: 70 / (1.75 × 1.75) = 22.9.",
      },
      {
        id: "risks",
        title: "Why is a high BMI a risk?",
        description: "The risk of heart disease, type 2 diabetes and high blood pressure goes up. BMI is not a diagnosis: if you are worried, see a doctor.",
      },
      {
        id: "activity",
        title: "How much should I move each week?",
        description: "Adults are advised to get at least 150 minutes of moderate activity and 2 days of strength training a week.",
      },
      {
        id: "nutrition",
        title: "What should I watch in my diet?",
        description: "Balance protein, carbs and fats, eat more vegetables and less sugar. After a crash diet, the weight often comes back.",
      },
    ],
  },
  forms: {
    tooShort: "Enter at least 2 characters",
    tooLong: "Enter at most {max} characters",
    phone: "Enter a valid phone number",
    email: "Enter a valid email address",
    choose: "Choose an option",
    limitTitle: "Too many requests were sent.",
    limit: "Please wait a little and try again.",
  },
  links: {
    title: "Get the app or message us",
    text: "FitNest is on the App Store and Google Play. Questions? Message us on WhatsApp.",
  },
  status: {
    notFoundTitle: "Page not found",
    home: "Home page",
    errorTitle: "This page did not load",
    errorText: "Wait a moment and try again.",
    retry: "Try again",
  },
  payment: {
    success: "Your payment was completed successfully",
    failed: "Your payment has failed",
    paymentMethod: "Payment method",
    date: "Date",
    status: "Status",
    successStatus: "Successful",
    failedStatus: "Failed",
  },
};

const ru: Messages = {
  ...en,
  nav: {
    payment: "Оплата",
    allPayments: "Все способы оплаты",
    hallsHint: "Найдите зал рядом",
    fitStoreHint: "Скидки в магазинах партнёров",
    aboutHint: "Что такое FitNest и наша цель",
    corporate: "Для бизнеса",
    contactHint: "Напишите нам свой вопрос",
    halls: "Фитнес-центры",
    plans: "Подписка",
    market: "Fit market",
    faq: "FAQ",
    bmi: "BMI",
    login: "Войти",
    signup: "Регистрация",
    howItWorks: "Как это работает",
    business: "Бизнес",
    downloadApp: "Скачать приложение",
    partners: "Наши партнёры",
    toggleTheme: "Светлая / тёмная тема",
  },
  cookies: {
    title: "Настройки cookie",
    text: "Мы хотим использовать статистические cookie, чтобы улучшать сайт.",
    allow: "Разрешить",
    decline: "Отклонить",
    manage: "Настройки",
    close: "Закрыть",
    alwaysOn: "Всегда включены",
    necessary: "Необходимые cookie",
    necessaryText: "Запоминают язык, светлую или тёмную тему и ваш выбор cookie. Без них сайт не работает правильно.",
    statistics: "Статистические cookie",
    statisticsText: "Google Analytics и Яндекс Метрика записывают открытые страницы, клики и движения на странице.",
    confirm: "Сохранить выбор",
    allowAll: "Разрешить все",
  },
  footer: {
    privacy: "Политика конфиденциальности",
    terms: "Условия использования",
    feedback: "Обратная связь",
    contact: "Контакты",
    tagline:
      "Одна подписка: доступ к сотням фитнес-центров. Экосистема фитнеса и здоровой жизни в Азербайджане.",
    platform: "Платформа",
    company: "О нас",
    partnership: "Сотрудничество",
    howItWorks: "Как это работает",
    halls: "Фитнес-центры",
    plans: "Подписка",
    fitStore: "FitStore",
    bmi: "ИМТ",
    about: "Кто мы",
    news: "Новости",
    corporate: "Корпоративное сотрудничество",
    becomePartner: "Стать партнёром",
    faq: "FAQ",
    copyright: "© 2026 FitNest",
  },
  home: {
    ...en.home,
    heroTitle: "Одна подписка: все возможности активной жизни",
    heroDescription:
      "Скачайте FitNest, выберите пакет и входите по QR-коду. Фитнес-центров в сети: {n}. Залы, бассейны, студии йоги: всё в одном приложении.",
    heroLine1Before: "Одна",
    heroLine1Accent: "подписка",
    heroLine2: "Все возможности",
    heroLine3: "активной жизни.",
    viewPackages: "Смотреть пакеты",
    heroGyms: "Фитнес-центры",
    heroTrainers: "Тренеры",
    heroPlatinum: "Platinum-залы",
    heroPlans: "Уровни пакетов",
    heroPause: "Остановить видео",
    heroPlay: "Включить видео",
    downloadTitle: "Установите FitNest на телефон",
    downloadDescription: "Выберите тариф, оплатите и входите в зал по QR-коду.",
    downloadClose: "Закрыть",
    qrDownloadTitle: "Считайте QR-код",
    qrDownloadSubtitle: "Отсканируйте камерой и откройте приложение",
    packageTiers: "Bronze · Silver · Gold · Platinum",
    packageLevelsLabel: "4 уровня пакетов",
    qrSuccessTitle: "QR-вход успешен",
    qrSuccessMeta: "Dream Body Pilates · 18:04",
    activePackage: "АКТИВНЫЙ ПАКЕТ",
    goldLabel: "Gold",
    visitsPerMonth: "12 визитов / мес",
    visitsUsed: "Использовано 7 визитов",
    stats: [
      { value: "{n}", label: "Фитнес-центров\nв одной сети" },
      { value: "45", label: "Премиум-площадок\nуровня Platinum" },
      { value: "12", label: "Визитов каждый месяц\nв любой центр" },
      { value: "4", label: "Уровня пакетов\nBronze     Platinum" },
    ],
    howTitle: "Четыре простых шага. И вы готовы к тренировке.",
    howEyebrow: "Как это работает",
    trustedBy: "Нам доверяют партнёры: {n}",
    howHeading: "Четыре простых шага.\nИ вы готовы к тренировке.",
    howItems: [
      { step: "Шаг первый", title: "Скачайте приложение", tag: "App Store и Google Play" },
      { step: "Шаг второй", title: "Выберите подписку", tag: "От Bronze до Platinum" },
      { step: "Шаг третий", title: "Найдите место", tag: "Ближе всего к вам" },
      { step: "Шаг четвёртый", title: "Войдите по QR", tag: "Без карты" },
    ],
    howQrChips: ["Сканируйте", "Доступ открыт", "Начинайте"],
    whyEyebrow: "Зачем одна подписка?",
    whyHeading: "Не привязывайтесь к одному залу.\nВыбирайте свой ритм.",
    whySubtitle: "Тренируйтесь по своему графику:\nподписка на 1, 3, 6 или 12 месяцев.",
    whyCards: [
      { title: "Быстрый вход по QR", desc: "Физическая карта не нужна. Откройте приложение и отсканируйте код." },
      { title: "Фитнес-центров в сети: {n}", desc: "Не подстраивайтесь под график одного зала. Выбирайте место по своему тарифу." },
      { title: "Центр рядом с вами", desc: "Где бы вы ни были, выбирайте ближайший." },
      { title: "Разные активности", desc: "Зал, бассейн, йога, пилатес и не только." },
    ],
    gymsEyebrow: "Залы",
    gymsHeading: "Лучшие площадки города.",
    allGyms: "Все залы",
    subscriptionTitle: "Подписка",
    subscriptionHeading: "Выберите план под свои цели",
    subscriptionDescription:
      "для более сбалансированной и активной жизни.",
    viewPlans: "Смотреть планы",
    plansEyebrow: "Подписка",
    plansHeading: "12 посещений в месяц.\nЗал выбираете вы.",
    monthShort: "мес",
    mostPopular: "Самый популярный",
    bestValue: "Выгоднее всего",
    selectPackage: "Выбрать пакет",
    savingsLabel: "экономия",
    planFeatures: {
      bronze: [
        "12 визитов / мес",
        "19 залов уровня Bronze",
        "Групповые тренировки",
        "Трекинг активности в приложении",
      ],
      silver: [
        "12 визитов / мес",
        "Залы Silver и Bronze",
        "Групповые тренировки",
        "Трекинг активности в приложении",
      ],
      gold: [
        "12 визитов / мес",
        "Залы Gold и уровней ниже",
        "Групповые тренировки",
        "Трекинг активности в приложении",
      ],
      platinum: [
        "12 визитов / мес",
        "Залы всех уровней",
        "Групповые тренировки",
        "Трекинг активности в приложении",
      ],
    },
    paymentEyebrow: "Гибкие способы оплаты",
    paymentHeading: "Оплачивайте картой ABB",
    paymentSubtitle: "Используйте дебетовые карты и карты рассрочки",
    details: "Подробнее",
    mobileTitle: "Мобильный FitNest",
    mobileHeading: "Станьте ближе к здоровому образу жизни",
    mobileDescription: "чтобы держать в балансе тело, мысли и мотивацию.",
    appEyebrow: "Приложение FitNest",
    appHeading: "Двигайся, открывай.\nЖиви с FitNest",
    appDescription:
      "От фитнеса до йоги и пилатеса, от плавания до wellness: всё для активного образа жизни в одном приложении.",
    appFeatures: [
      {
        title: "Найди своё место",
        desc: "Выбирай среди {n} центров по типу активности, расстоянию и подписке.",
      },
      {
        title: "Удобный вход по QR",
        desc: "Без очереди: отсканируй код и начинай тренировку.",
      },
      {
        title: "Открой предложения FitStore",
        desc: "Спортивное питание, одежду и аксессуары у партнёров, со специальными скидками.",
      },
      {
        title: "Отслеживай результаты",
        desc: "Проверяй визиты, активность и оставшиеся лимиты в любой момент.",
      },
    ],
    ecoEyebrow: "Растём вместе",
    ecoHeading: "Найдите своё место в экосистеме FitNest.",
    corporateTitle: "Корпоративным клиентам",
    corporateDesc:
      "Дайте команде фитнес и wellness. Гибкие решения, простое управление, довольные сотрудники.",
    corporateCta: "Получить корпоративное предложение",
    partnerTitle: "Фитнес-центрам",
    partnerDesc:
      "Подключите центр к сети FitNest. Новые гости, выше загрузка, больше доход.",
    partnerCta: "Стать партнёром",
    storeEyebrow: "FitStore",
    storeHeading: "Мы рядом и после тренировки.",
    storeDescription:
      "FitStore: раздел спорта и здоровья внутри приложения FitNest. Смотрите предложения партнёров и заказывайте со скидкой.",
    storeCta: "Узнать FitStore",
    storeItems: [
      { title: "Протеин и добавки", subtitle: "Скидка до 5%" },
      { title: "Спортивная одежда", subtitle: "Магазины-партнёры" },
      { title: "Аксессуары и инвентарь", subtitle: "Избранные предложения" },
    ],
    bmiEyebrow: "ИМТ",
    bmiHeading: "Узнайте индекс\nмассы тела.",
    bmiDescription:
      "Введите рост и вес, рассчитайте ИМТ и получите пояснение к результату.",
    heightLabel: "Рост",
    weightLabel: "Вес",
    bmiHealthyWeight: "Нормальный вес для вашего роста",
    bmiLow: "Недостаток",
    bmiNormal: "Норма",
    bmiOver: "Избыточный вес",
    bmiObese: "Ожирение",
    monthlyPlan: "мес. план",
    trialPlan: "Пробный план",
    entry: "посещений",
    unlimitedEntry: "безлимит",
    oldPrice: "Старая цена",
    features: "особенности плана",
    gymEntryCount: "Количество посещений",
    freezeDays: "дней заморозки",
    carouselAria: "Карусель тарифов",
    planAria: "тариф",
  },
  offers: {
    ...en.offers,
    eyebrow: "Подписка",
    heroTitle: "12 посещений в месяц.\nЗал выбираете вы.",
    heroDescription:
      "Начните с Bronze. С Platinum открыты двери всех залов.",
    months: "мес",
    whatAwaits: "планах: что включено?",
    includedGyms: "Залы в составе пакета",
    appHeading: "Сделайте шаг к здоровому образу жизни",
    appDescription: "чтобы держать тело, разум и мотивацию в балансе.",
    moreFeatures: "Ещё преимущества: {n}",
    lessFeatures: "Свернуть",
    faq: {
      title: "Частые вопросы",
      description: "Что нужно знать о подписке и оплате.",
      contact: "Напишите нам",
      items: [
        {
          question: "Как оформить подписку?",
          answer:
            "Откройте раздел «Подписка» в приложении FitNest, выберите пакет и оплатите. Пакет станет активным сразу после оплаты.",
        },
        {
          question: "Чем отличаются пакеты?",
          answer:
            "Числом залов, услугами и скидками у партнёров. В каждый следующий пакет входят залы и услуги предыдущих.",
        },
        {
          question: "Что означает число посещений?",
          answer:
            "Это общий лимит посещений для всех залов пакета. Можно ходить в один зал или в разные.",
        },
        {
          question: "Как можно оплатить?",
          answer:
            "Банковской картой, через Apple Pay или Google Pay.",
        },
        {
          question: "Можно ли сменить пакет?",
          answer:
            "Да, когда закончатся посещения в текущем пакете. Нажмите «Изменить подписку» в приложении.",
        },
        {
          question: "Продлевается ли подписка автоматически?",
          answer:
            "Только если вы включили автопродление для подписки на 1 месяц. Отключить его можно на экране активной подписки.",
        },
        {
          question: "Можно ли отменить подписку?",
          answer:
            "Нет, купленную подписку отменить нельзя. Автопродление можно отключить.",
        },
      ],
    },
    ctaTitle: "Выбрали тариф? Активируйте в приложении.",
    ctaDescription:
      "Подписка оформляется только в приложении FitNest. Скачайте, выберите пакет и начните первую тренировку сегодня.",
  },
  hemreylik: {
    title: "Скидки солидарности",
    subtitle: "Абонементы на 3, 6 и 12 месяцев\nпо цене кампании солидарности.",
    termsTitle: "Условия кампании",
    termsDescription: "Скидка до 50% на абонементы на 3, 6 и 12 месяцев!",
    discounts: [
      { months: "3", text: "месяца - ", percent: "скидка 20 %", price: "Platinum • 480 AZN вместо 600 AZN" },
      { months: "6", text: "месяцев - ", percent: "скидка 25 %", price: "Platinum • 913,50 AZN вместо 1 218 AZN" },
      { months: "12", text: "месяцев - ", percent: "скидка 50 %", price: "Platinum • 1 200 AZN вместо 2 400 AZN" },
    ],
    period: {
      title: "Кампания действует 1–31 декабря.",
      description: "До 31 декабря 23:59 по бакинскому времени",
    },
    rules: [
      { title: "Каждый пользователь", description: "может воспользоваться 1 раз." },
      { title: "Абонемент на 1 месяц", description: "не участвует в кампании." },
      { title: "Скидка", description: "применяется автоматически." },
      { title: "FitCoin", description: "применяется к сумме со скидкой." },
    ],
    slides: {
      bolOdeTitle: "Делите не тренировку,\nа **ОПЛАТУ**",
      bolOdeSubtitle: "Оплачивайте подписку FitNest частями с Birbank «Böl ödə»",
      abbTitle: "Купите сейчас, платите позже с ABB",
      abbSubtitle: "Действует для абонементов на 3, 6 и 12 месяцев.",
      cardTitle: "Оплачивайте дебетовыми и рассрочными картами Birbank",
    },
    tabs: {
      hemreylik: "Скидки солидарности",
      bolOde: "Birbank Böl-Ödə",
      abb: "ABB: купите сейчас, платите позже",
      card: "Дебетовые и рассрочные карты Birbank",
    },
  },
  paymentOptions: {
    ...en.paymentOptions,
    eyebrow: "Особые способы оплаты",
    listDescription: "Оплатите подписку сразу, в рассрочку или с помощью Coin.",
    otherTitle: "Другие способы оплаты",
    stepsTitle: "Как оплатить?",
    stepsDescription: "Оформите подписку в рассрочку за три шага.",
    calculator: {
      plan: "Тариф подписки",
      payments: "Равных платежей: {n}",
      total: "Итого",
      basis: "По цене подписки на {n} мес.",
    },
    birbankTitle: "Оплачивайте картой Birbank",
    birbankDescription:
      "Оформите подписку FitNest дебетовыми и рассрочными картами Birbank или через «Böl ödə».",
    abbTitle: "Оплачивайте картой ABB",
    abbDescription:
      "Оформите подписку FitNest дебетовыми и рассрочными картами ABB или по программе «Купи сейчас, плати позже».",
    coinEyebrow: "FitNest Coin",
    coinTitle: "Копите Coin и\nполучайте больше",
    coinDescription:
      "Будьте активны в FitNest, копите Coin и используйте их для спецвозможностей, скидок и предложений партнёров.",
    bobTitle: "Оплачивайте картой Bank of Baku",
    bobDescription:
      "Оформите подписку FitNest в рассрочку картами Bank of Baku и не прерывайте здоровый ритм.",
    zeroPercent: "0%",
    commission: "комиссия",
    upTo12Months: "До 12 месяцев",
    installment: "рассрочка",
    learnMore: "Подробнее",
    abbDetail: {
      ...en.paymentOptions.abbDetail,
      back: "Спецпредложения",
      howTitle: "Карты",
      howDescription:
        "Держатели карт ABB могут оформить подписку FitNest в рассрочку. Разделите платёж удобнее и продолжайте тренировки.",
      steps: [
        {
          title: "Выберите тариф",
          description: "Выберите подходящую подписку FitNest.",
        },
        {
          title: "Выберите карту ABB",
          description: "При оплате используйте\nкарту ABB.",
        },
        {
          title: "Оплатите в рассрочку",
          description: "Разделите на выбранный срок и начните тренировки.",
        },
      ],
      termsTitle: "Условия рассрочки",
      termsDescription:
        "Подписку FitNest можно оформить на указанные сроки без комиссии.",
      periodColumn: "Срок рассрочки",
      commissionColumn: "Комиссия",
      planTitle: "Купи сейчас, плати позже",
      planDescription: "Точный лимит и срок определяются по результату заявки.",
      planFacts: [
        { label: "Сумма", value: "100–5000 ₼" },
        { label: "Срок", value: "До 24 месяцев" },
        { label: "Годовой процент", value: "Для клиента нет" },
        { label: "ФГПС", value: "0% – 30.23%" },
      ],
      planNotes: ["Без поручителя и залога"],
      planListTitle: "План платежей",
      planItems: [
        { title: "Раз в 2 недели", description: "Чаще, небольшими частями" },
        { title: "Раз в месяц", description: "Удобный ежемесячный платёж" },
      ],
    },
    birbankDetail: {
      back: "Спецпредложения",
      howTitle: "Карты",
      howDescription:
        "Держатели Birkart могут оформить подписку FitNest в рассрочку. Разделите платёж удобнее и продолжайте тренировки.",
      steps: [
        {
          title: "Выберите тариф",
          description: "Выберите подходящую подписку FitNest.",
        },
        {
          title: "Выберите карту Birbank",
          description: "При оплате используйте\nкарту Birbank.",
        },
        {
          title: "Оплатите в рассрочку",
          description: "Разделите на выбранный срок и начните тренировки.",
        },
      ],
      termsTitle: "Условия рассрочки",
      termsDescription:
        "Подписку FitNest можно оформить на указанные сроки без комиссии.",
      periodColumn: "Срок рассрочки",
      commissionColumn: "Комиссия",
      planTitle: "Böl-Ödə",
      planDescription: "Получите подписку сразу и оплатите 4 равными частями за 2 месяца.",
      planFacts: [
        { label: "Лимит", value: "50-400 ₼" },
        { label: "Оплата", value: "4 части" },
        { label: "Срок", value: "2 месяца" },
        { label: "Процент", value: "0%" },
      ],
      planNotes: [
        "При своевременной оплате нет процентов и комиссии.",
        "Деньги на карте не требуются.",
      ],
      planListTitle: "Кто может подать заявку",
      planItems: [
        "Возраст 18–67 лет",
        "Официальный доход",
        "Стаж на последнем месте работы от 3 месяцев (для пенсионеров не требуется)",
        "FİN-код и мобильный номер, зарегистрированный в Birbank",
      ],
    },
    bobDetail: {
      ...en.paymentOptions.bobDetail,
      back: "Спецпредложения",
      howTitle: "Карты",
      howDescription:
        "Держатели карт Bank of Baku могут оформить подписку FitNest в рассрочку. Разделите платёж удобнее и продолжайте тренировки.",
      steps: [
        {
          title: "Выберите тариф",
          description: "Выберите подходящую подписку FitNest.",
        },
        {
          title: "Выберите карту Bank of Baku",
          description: "При оплате используйте\nкарту Bank of Baku.",
        },
        {
          title: "Оплатите в рассрочку",
          description: "Разделите на выбранный срок и начните тренировки.",
        },
      ],
      termsTitle: "Условия рассрочки",
      termsDescription:
        "Подписку FitNest можно оформить на указанные сроки без комиссии.",
      periodColumn: "Срок рассрочки",
      commissionColumn: "Комиссия",
    },
    coinDetail: {
      ...en.paymentOptions.coinDetail,
      back: "Спецпредложения",
      calcTitle: "Сколько стоят ваши Coin?",
      calcDescription: "Выберите количество Coin и узнайте, насколько меньше вы заплатите за подписку.",
      facts: [
        { value: "50 Coin", label: "в подарок за регистрацию" },
        { value: "1 ₼ = 1 Coin", label: "за каждый фактически оплаченный манат" },
        { value: "12 месяцев", label: "действуют с первого Coin" },
      ],
      rulesTitle: "Правила Coin",
      sections: [
        {
          title: "Общие положения",
          body: "FitNest Coin позволяет пользователям получать Coin за активность на платформе и использовать их при покупке подписки. Система Coin поддерживает активность в FitNest и помогает пользоваться возможностями платформы.",
        },
        {
          title: "Начисление Coin",
          body: "Новым пользователям начисляется 50 Coin в подарок. После применения скидок за каждый фактически оплаченный 1 AZN начисляется 1 Coin.",
        },
        {
          title: "Стоимость Coin",
          body: "20 Coin = 1 AZN. Накопленные Coin можно использовать при оформлении подписки FitNest.",
        },
        {
          title: "Использование Coin",
          body: "Coin используются только при покупке подписки FitNest. Coin нельзя обналичить или перевести на другой аккаунт.",
        },
        {
          title: "Срок действия Coin",
          body: "Срок действия Coin составляет 12 месяцев с даты получения первого Coin. Просроченные Coin использовать нельзя.",
        },
        {
          title: "Скидки и начисление Coin",
          body: "Если к покупке применена скидка, Coin начисляются исходя из фактически оплаченной суммы после скидки. За каждый фактически оплаченный 1 AZN начисляется 1 Coin.",
        },
        {
          title: "Coin при возврате",
          body: "При возврате подписки Coin, использованные при этой покупке, возвращаются на баланс. Coin, начисленные за эту покупку, списываются с баланса.",
        },
        {
          title: "Баланс Coin",
          body: "Текущий баланс Coin можно увидеть в приложении FitNest. Баланс обновляется по начисленным и использованным Coin.",
        },
        {
          title: "Перевод и обналичивание Coin",
          body: "Coin можно использовать только на своём аккаунте. Обменять Coin на деньги или перевести на другой счёт нельзя.",
        },
        {
          title: "История Coin",
          body: "В приложении можно открыть историю Coin и посмотреть начисленные и использованные Coin.",
        },
      ],
    },
  },
  fitMarket: {
    heroTitle: "Скидки у {n} партнёров",
    heroDescription: "Спорттовары, клиники, путешествия. Покажи активную подписку FitNest и получи скидку.",
    newBadge: "Новое",
    discount: "скидка",
    listEmpty: "Подходящих партнёров не найдено.",
  },
  centers: {
    ...en.centers,
    eyebrow: "Фитнес-центры",
    heroTitle: "{n} центров в одной подписке",
    heroDescription:
      "Залы, бассейны, студии йоги и пилатеса, бокс-клубы. Фильтруйте по уровню пакета и найдите ближайший.",
    found: "Найдено: {n}",
    showMap: "Показать карту",
    mapHintCtrl: "Чтобы изменить масштаб, прокрутите карту с нажатой клавишей Ctrl",
    mapHintCommand: "Чтобы изменить масштаб, прокрутите карту с нажатой клавишей ⌘",
    mapHintTouch: "Двигайте карту двумя пальцами",
    searchPlace: "Поиск места",
    cityDistrict: "Город",
    rayon: "Район",
    trainingTypes: "Категория",
    membership: "Подписка",
    view: "Вид",
    viewBig: "С большими фото",
    viewList: "По два в ряд",
    viewGrid: "По четыре в ряд",
    pages: "Страницы",
    previousPage: "Предыдущая страница",
    nextPage: "Следующая страница",
    loadMore: "Ещё",
    allOption: "Все",
    reset: "Сброс",
    closeFilters: "Закрыть",
    listEmpty: "Подходящих центров не найдено.",
    workHours: "Часы работы",
    detailsAria: "подробности",
    detailsSubtitle: "Идеальное место, чтобы стать сильнее и энергичнее.",
    previousImage: "Предыдущее фото",
    nextImage: "Следующее фото",
    aboutGym: "О зале",
    aboutText:
      "ProFit Club предлагает просторные зоны, современное оборудование и комфортную атмосферу для любого уровня.",
    amenities: "Возможности",
    planServices: "Возможностей: {count}",
    planIncluded: "Входит",
    note: "Примечание",
    equipment: "Оборудование",
    equipmentText:
      "Кардио-тренажеры • Функциональная зона • Стойка для приседа • Гантели/штанги • Кабельные тренажеры • Зона растяжки",
    coaches: "Тренеры",
    contact: "Контакт",
    address: "Адрес",
    workHoursTitle: "Часы работы",
    map: "Карта",
    gymAccess: "Поддерживаемые подписки",
    viewSubscriptions: "Смотреть подписки",
    planNotIncluded: "Не входит",
    directions: "Построить маршрут",
    allPhotos: "Все фото ({n})",
    pausePhotos: "Остановить показ фото",
    playPhotos: "Включить показ фото",
    openUntil: "Открыто до {time}",
    opensAt: "Закрыто, откроется в {time}",
    closedNow: "Сейчас закрыто",
    closedDay: "Закрыто",
    everyDay: "Каждый день",
    general: "Общие",
    women: "Женщины",
    men: "Мужчины",
  },
  faq: {
    title: "Часто задаваемые вопросы",
    contactBefore: "Не нашли ответ?",
    contactAfter: "напишите на этот адрес. Наша команда поможет.",
    searchPlaceholder: "Найти вопрос",
    search: "Найти",
    categories: "Категории",
    count: "Вопросов: {n}",
    other: "Другие вопросы",
    empty: "Пока нет добавленных вопросов.",
    emptySearch: "Подходящих вопросов не найдено.",
  },
  news: {
    eyebrow: "Новости",
    title: "Новости FitNest",
    description:
      "Новые залы, обновления приложения и события сообщества. Всё здесь.",
    backToList: "Все новости",
    ctaTitle: "Начни тренироваться с FitNest",
    ctaDescription: "Одна подписка: {n} фитнес-центров.",
    ctaButton: "Скачать приложение",
  },
  contact: {
    title: "Есть вопрос? Мы на связи.",
    description:
      "Команда поддержки отвечает каждый день с 09:00 до 21:00. Обычно отвечаем в течение 1 рабочего дня.",
    emailLabel: "Эл. почта",
    addressLabel: "Адрес",
    address: "Баку, Азербайджан",
    hoursLabel: "Часы работы",
    hours: "Ежедневно, 09:00–21:00",
    phoneLabel: "Телефон",
    talkTitle: "Удобнее поговорить?",
    callNow: "Позвонить",
    questionTab: "У меня вопрос",
    partnerTab: "Хочу стать партнёром",
    formTitle: "Напишите нам",
    formSubtitle: "Заполните форму. Ответим как можно скорее",
    name: "Имя",
    email: "Эл. почта",
    topic: "Выберите тему",
    topics: [
      { value: "question", label: "Вопрос" },
      { value: "support", label: "Поддержка" },
      { value: "partnership", label: "Партнёрство" },
      { value: "other", label: "Другое" },
    ],
    message: "“Напишите сообщение здесь...”",
    send: "Отправить",
    sending: "Отправка...",
    successTitle: "Ваше сообщение принято!",
    success: "Наша команда скоро свяжется с вами.",
    errorTitle: "Сообщение не было сохранено.",
    error: "Пожалуйста, попробуйте ещё раз",
  },
  corporate: {
    gymsText: "фитнес-центры",
    whyTitle: "Одна подписка на всю команду",
    whyText: "Сотрудник выбирает зал рядом с домом или работой и идёт на тренировку.",
    citiesText: "Города с нашими залами-партнёрами",
    otherCities: "Другие города",
    gymsLink: "Смотреть залы",
    networkText: "Тренажёрные залы, студии йоги и пилатеса, бассейны и спортивные магазины.",
    networkLabel: "залы и магазины-партнёры",
    title: "Здоровая команда,\nсильная компания",
    description: "Дайте команде одну подписку на спорт.",
    formTitle: "Получить корпоративное предложение",
    formSubtitle: "Свяжемся с вами в течение 1 рабочего дня.",
    name: "Имя",
    company: "Название компании",
    phone: "+994-xx xxx xx xx",
    email: "Эл. почта",
    employees: "Число сотрудников",
    employeeOptions: [
      { value: "1-10", label: "1–10" },
      { value: "11-50", label: "11–50" },
      { value: "51-200", label: "51–200" },
      { value: "200+", label: "200+" },
    ],
    notes: "Ваш вопрос или дополнительные заметки....",
    submit: "Получить предложение",
    sending: "Отправка...",
    successTitle: "Ваша заявка принята!",
    success: "Наша команда скоро свяжется с вами.",
    errorTitle: "Заявка не была сохранена.",
    error: "Пожалуйста, попробуйте ещё раз",
    benefitsTitle: "Что это даёт вашей компании?",
    benefits: [
      {
        title: "Энергичная команда",
        text: "Сотрудники, которые регулярно занимаются спортом, продуктивнее и меньше подвержены стрессу.",
      },
      {
        title: "Привлекательный benefit",
        text: "Привлекайте и удерживайте таланты, фитнес-benefit один из самых желанных бонусов.",
      },
      {
        title: "Свобода выбора",
        text: "Каждый выбирает зал и тренировку под свой график и интересы.",
      },
      {
        title: "Простая организация",
        text: "Не нужно заключать договор с каждым залом, все вопросы решает одна команда.",
      },
    ],
    howTitle: "Как это работает?",
    howText: "Три шага от заявки до первой тренировки.",
    steps: [
      {
        title: "Оставьте заявку",
        text: "Заполните форму, и команда подготовит предложение.",
      },
      {
        title: "Выберите подписку",
        text: "Пакет под число сотрудников и бюджет.",
      },
      {
        title: "Активируйте",
        text: "Сотрудники скачивают приложение и входят в зал по QR-коду.",
      },
    ],
  },
  partner: {
    title: "Подключите зал или магазин к FitNest",
    description:
      "Пользователи FitNest находят в приложении ближайшие фитнес-центры и магазины FitStore. Заполните пустые часы зала, приведите в магазин новых покупателей.",
    heroCta: "Стать партнёром",
    calculatorTitle: "Рассчитайте доход",
    visitsLabel: "Визиты FitNest в месяц",
    levelLabel: "Уровень зала",
    ratePerVisit: "{rate} ₼ / визит",
    bronze: "Bronze",
    silver: "Silver",
    gold: "Gold",
    platinum: "Platinum",
    revenueLabel: "Ориентировочный доп. доход в месяц",
    whyTitle: "Почему партнёр FitNest?",
    reasons: [
      {
        title: "Новый поток клиентов",
        text: "Тысячи активных пользователей видят ваш зал или магазин в приложении, без затрат на рекламу.",
      },
      {
        title: "Без риска",
        text: "Нет абонентской платы и скрытых платежей. Залы зарабатывают на реальных визитах, магазины предлагают скидку пользователям FitNest.",
      },
      {
        title: "Прозрачная отчётность",
        text: "Каждый визит и платёж вашего зала видны в реальном времени в партнёрской панели.",
      },
    ],
    formTitle: "Оставьте заявку, чтобы подключить зал или магазин",
    formSubtitle: "Команда свяжется с вами в течение 1 рабочего дня.",
    gymName: "Название зала или магазина",
    contactName: "Контактное лицо",
    phone: "+994-xx xxx xx xx",
    email: "Эл. почта",
    activity: "Тип активности",
    addActivity: "Добавить",
    customActivity: "Другой вид деятельности",
    activityOptions: [
      { value: "fitness", label: "Фитнес" },
      { value: "yoga", label: "Йога / пилатес" },
      { value: "pool", label: "Бассейн" },
      { value: "martial", label: "Единоборства" },
      { value: "store", label: "Спортивный магазин" },
      { value: "other", label: "Другое" },
    ],
    submit: "Отправить заявку",
    sending: "Отправка...",
    successTitle: "Ваша заявка принята!",
    success: "Наша команда скоро свяжется с вами.",
    errorTitle: "Заявка не была сохранена.",
    error: "Пожалуйста, попробуйте ещё раз",
  },
  about: {
    title: "Строим фитнес-экосистему\nи здоровый образ жизни Азербайджана.",
    description:
      "FitNest это мобильная платформа, которая даёт доступ к сотням фитнес-центров по одной подписке. Наша цель проста: сделать спорт доступным, гибким и приятным для каждого.",
    introTitle: "Мы упрощаем путь к спорту",
    introText: "Больше не нужен отдельный абонемент в каждый зал. Выберите план и тренируйтесь там, где вам удобно.",
    missionTitle: "Наша миссия",
    missionText:
      "Убрать все барьеры между людьми и фитнес-центрами: одно приложение, одна подписка, сотни площадок. Поддержать каждого технологией, чтобы можно было строить спортивную жизнь в своём ритме.",
    goalsTitle: "Наши цели",
    goalsText:
      "Стать платформой №1 для всех в Азербайджане, кто ищет здоровый образ жизни, региональным примером экосистемы, где спорт, wellness, контент и покупки собраны вместе.",
    valuesTitle: "Принципы, которые нас ведут",
    values: [
      {
        title: "Человек в центре",
        text: "Решения определяют комфорт пользователя и его реальные потребности.",
      },
      {
        title: "Прозрачность",
        text: "Открытые цены, понятные условия и подписка без скрытых платежей.",
      },
      {
        title: "Технологии",
        text: "QR-вход, умный поиск и цифровое управление: всё в одном приложении.",
      },
      {
        title: "Локальная экосистема",
        text: "Растём вместе с местными центрами, бизнесом и сообществом.",
      },
    ],
  },
  feedback: {
    title: "Жалобы и предложения",
    subtitle: "Что не понравилось или что нам улучшить? Напишите нам.",
    requestType: "Тип обращения",
    complaint: "Жалоба",
    suggestion: "Предложение",
    other: "Другое",
  },
  privacy: {
    title: "Политика конфиденциальности",
    subtitle:
      "Политика сбора, использования и защиты\nперсональных данных на платформе FitNest.",
    updatedLabel: "Последнее обновление:",
    empty: "Политика конфиденциальности сейчас недоступна.",
  },
  terms: {
    title: "Условия использования",
    subtitle:
      "Условия и правовые положения, действующие при использовании сервисов FitNest. Пользуясь сайтом и мобильным приложением FitNest, вы считаетесь принявшими эти условия.",
    updatedLabel: "Последнее обновление:",
    empty: "Условия использования сейчас недоступны.",
  },
  bmi: {
    ...en.bmi,
    heroTitle: "Индекс массы тела",
    heroDescription: "Проверьте, соответствует ли вес вашему росту.",
    panelTitle: "Введите рост и вес и сразу увидите результат.",
    meaningTitle: "Что означает ваш результат?",
    meaningDescription:
      "Диапазоны указаны для людей старше 18 лет. Если результат вне нормы, начните с движения и питания и меняйте вес постепенно.",
    ranges: {
      underweight: "Ниже 18,5",
      normal: "18,5–24,9",
      overweight: "25–29,9",
      obesity: "30 и выше",
    },
    limitsTitle: "Чего не показывает ИМТ?",
    limitsDescription: "ИМТ полезен как ориентир, но подходит не всем одинаково.",
    limits: [
      {
        id: "muscle",
        title: "Мышцы",
        description: "ИМТ не отличает мышцы от жира. У мускулистого человека он может быть высоким.",
      },
      {
        id: "gender",
        title: "Пол",
        description: "При одинаковом ИМТ у женщин доля жира обычно выше, чем у мужчин.",
      },
      {
        id: "age",
        title: "Возраст",
        description: "С возрастом мышц становится меньше, а жира больше. ИМТ может этого не показать.",
      },
      {
        id: "pregnancy",
        title: "Беременность",
        description: "Во время беременности вес естественно растёт. Считайте по весу до неё.",
      },
    ],
    age: "Возраст",
    gender: "Пол",
    male: "Мужской",
    female: "Женский",
    noResult: "Введите рост и вес, чтобы увидеть результат.",
    facts: "Факты и рекомендации",
    goalLabel: "Ваша цель (можно выбрать несколько)",
    restingCalories: "Расход калорий в покое за день",
    kcal: "ккал",
    childNote: "Эта шкала для взрослых. До 18 лет результат должен оценить врач.",
    goalsTitle: "Сделайте первый шаг к своей цели",
    goalsDescription: "Выберите цель и оставьте номер. Мы позвоним и расскажем о тренировках, питании и возможностях FitNest.",
    goals: [
      {
        id: "muscle",
        title: "Набрать мышцы",
      },
      {
        id: "endurance",
        title: "Повысить выносливость",
      },
      {
        id: "lifestyle",
        title: "Здоровый образ жизни",
      },
      {
        id: "shape",
        title: "Оставаться в форме",
      },
      {
        id: "weight-loss",
        title: "Снизить вес",
      },
    ],
    phone: "Мобильный номер",
    phonePlaceholder: "xxxxxxxxx",
    email: "Эл. почта (необязательно)",
    consent:
      "Я согласен(на), что мои данные будут использованы по этой заявке и команда FitNest может со мной связаться.",
    contactCta: "Свяжитесь со мной",
    contactSuccess: "Наша команда скоро свяжется с вами.",
    contactSuccessTitle: "Ваша заявка принята!",
    contactErrorTitle: "Заявка не была сохранена.",
    contactError: "Пожалуйста, попробуйте ещё раз",
    contactSending: "Отправка...",
    privacy: "Политика конфиденциальности",
    phoneError: "Введите корректный мобильный номер",
    emailError: "Введите корректный email",
    metricsError: "Сначала укажите рост и вес выше.",
    goalError: "Выберите цель.",
    consentError: "Подтвердите согласие.",
    metaMessages: {
      underweight: "Вес маловат для вашего роста. Помогут силовые тренировки и достаточное питание.",
      normal: "Вес в норме. Поддерживайте форму регулярными тренировками.",
      overweight: "Чуть больше движения каждый день и умеренные порции станут хорошим началом.",
      obesity: "Перед началом тренировок проконсультируйтесь с врачом.",
    },
    infoItems: [
      {
        id: "formula",
        title: "Как рассчитывается ИМТ?",
        description: "Вес (кг) делится на рост в квадрате (м²). Например, для 70 кг и 175 см: 70 / (1,75 × 1,75) = 22,9.",
      },
      {
        id: "risks",
        title: "Чем опасен высокий ИМТ?",
        description: "Растёт риск болезней сердца, диабета 2 типа и высокого давления. ИМТ не диагноз: если вас что-то беспокоит, обратитесь к врачу.",
      },
      {
        id: "activity",
        title: "Сколько нужно двигаться в неделю?",
        description: "Взрослым рекомендуют минимум 150 минут умеренной активности и 2 дня силовых тренировок в неделю.",
      },
      {
        id: "nutrition",
        title: "На что обратить внимание в питании?",
        description: "Соблюдайте баланс белков, углеводов и жиров, ешьте больше овощей и меньше сахара. После жёсткой диеты вес часто возвращается.",
      },
    ],
  },
  forms: {
    tooShort: "Введите минимум 2 символа",
    tooLong: "Введите не более {max} символов",
    phone: "Введите корректный номер телефона",
    email: "Введите корректный адрес эл. почты",
    choose: "Выберите вариант",
    limitTitle: "Отправлено слишком много заявок.",
    limit: "Подождите немного и попробуйте снова.",
  },
  links: {
    title: "Скачай приложение или напиши нам",
    text: "FitNest есть в App Store и Google Play. Есть вопросы? Напиши нам в WhatsApp.",
  },
  status: {
    notFoundTitle: "Страница не найдена",
    home: "Главная",
    errorTitle: "Страница не загрузилась",
    errorText: "Подождите немного и попробуйте снова.",
    retry: "Попробовать снова",
  },
  payment: {
    success: "Оплата прошла успешно",
    failed: "Оплата не удалась",
    paymentMethod: "Способ оплаты",
    date: "Дата",
    status: "Статус",
    successStatus: "Успешно",
    failedStatus: "Ошибка",
  },
};

export const messages: Record<Locale, Messages> = {
  az,
  en,
  ru,
};
