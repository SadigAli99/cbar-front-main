export const ROUTES = {
  home: '/',
  // -------------------------------------------About
  about: '/about',
  history: '/about/history',
  organizationalStructure: '/about/organizational-structure',
  management: {
    list: '/about/management-board',
    detail: (slug: string) => `/about/management-board/${slug}`,
  },
  leadership: {
    list: '/about/leadership',
    detail: (slug: string) => `/about/leadership/${slug}`,
  },
  formerChairman: '/about/former-chairman',
  missionValues: '/about/missions-values',
  contact: '/about/contact',
  // -------------------------------------------

  // -------------------------------------------Statictics
  statistics: '/statistics',
  statisticalBulletin: '/statistics/statistical-bulletin',
  macroeconomicIndicators: '/statistics/macroeconomic-indicators',
  monetaryIndicators: '/statistics/monetary-indicators',
  externalSector: '/statistics/external-sector',
  creditInstitutions: '/statistics/credit-institutions',
  statisticsInsurance: '/statistics/insurance',
  statisticsCapitalMarket: '/statistics/capital-market',
  statisticsPaymentSystem: '/statistics/payment-system-indicators',
  statisticalReleases: '/statistics/schedule-of-statistical-releases',
  statisticsDataRevision: '/statistics/data-revision-policy',
  statisticsMethodology: '/statistics/methodology',
  nsdp: '/statistics/statistical-data-for-nsdp',
  // -------------------------------------------

  // -------------------------------------------Legal Acts
  legalActs: '/legal-acts',

  legalFramework: '/legal-acts/legal-framework-of-the-central-bank',

  creditInstitutionLaw: '/legal-acts/creditinstitutions/laws',
  creditInstitutionPresidentacts: '/legal-acts/creditinstitutions/presidentacts',
  creditInstitutionCabinetministersacts: '/legal-acts/creditinstitutions/cabinetministersacts',
  creditInstitutionRegulation: '/legal-acts/creditinstitutions/regulation',

  paymentsLaw: '/legal-acts/payments/laws',
  paymentsRegulation: '/legal-acts/payments/regulation',

  capitalmarketLaw: '/legal-acts/capitalmarket/laws',
  capitalmarketPresidentacts: '/legal-acts/capitalmarket/presidentacts',
  capitalmarketCabinetministersacts: '/legal-acts/capitalmarket/cabinetministersacts',
  capitalmarketRegulation: '/legal-acts/capitalmarket/regulation',

  insuranceLaw: '/legal-acts/insurance/laws',
  insurancePresidentacts: '/legal-acts/insurance/presidentacts',
  insuranceCabinetministersacts: '/legal-acts/insurance/cabinetministersacts',
  insuranceRegulation: '/legal-acts/insurance/regulation',

  currencyregulationLaw: '/legal-acts/currencyregulation/laws',
  currencyregulationRegulation: '/legal-acts/currencyregulation/regulation',

  legalActsStatistics: '/legal-acts/statistics',

  legalActsMethodologicaldocuments: '/legal-acts/methodologicaldocuments',

  othersCodesotherlaws: '/legal-acts/others/codesotherlaws',
  othersPresidentacts: '/legal-acts/others/presidentacts',
  othersCabinetministersacts: '/legal-acts/others/cabinetministersacts',
  othersRegulation: '/legal-acts/others/regulation',
  // -------------------------------------------

  // -------------------------------------------Financial Technologies
  financialTechnologies: '/financial-technologies',
  openBanking: '/financial-technologies/open-banking',
  specialAdjustmentMode: '/financial-technologies/special-adjustment-mode',
  kyc: '/financial-technologies/kyc',
  virtualAssets: '/financial-technologies/virtual-assets',
  digitalCurrency: '/financial-technologies/central-bank-digital-currency',
  // -------------------------------------------

  // -------------------------------------------International Cooperation
  internationalCooperation: '/international-cooperation',
  internationalOrganizations: '/international-cooperation/organizations',
  internationalCentralBanks: '/international-cooperation/central-banks',
  internationalEvents: '/international-cooperation/events',
  internationalMembership: '/international-cooperation/membership',
  // -------------------------------------------

  // -------------------------------------------Financial Development Strategy
  strategy: '/strategy',
  strategyExecutionStatus: '/strategy/execution-status',
  // -------------------------------------------

  // -------------------------------------------Financial Literacy
  financialLiteracy: '/financial-literacy',
  financialLiteracyEvents: '/financial-literacy/events',
  financialLiteracyPortal: '/financial-literacy/financial-literacy-portal',
  virtualEducationPlatform: '/financial-literacy/virtual-education-platform',
  financialInfoSearchSystem: '/financial-literacy/information-search-system',
  // -------------------------------------------

  // -------------------------------------------Financial Development Strategy
  faq: '/faq',
  // -------------------------------------------

  // -------------------------------------------Rate Corridor
  rateCorridor: '/rate-corridor',
  // -------------------------------------------

  // -------------------------------------------Publication and Researches
  publicationsResearches: '/publications-and-researches',
  annualReports: '/publications-and-researches/annual-reports',
  riskBasedSupervisionCbar: '/publications-and-researches/risk-supervision-cbar',
  supervisionRoadmapCbar: '/publications-and-researches/supervision-roadmap-cbar',
  financeCybersecurity: '/publications-and-researches/finance-cybersecurity',
  workingPaperSeries: '/publications-and-researches/working-paper-series',
  econometricModels: '/publications-and-researches/econometric-models',
  intersectoralFinancialFlows: '/publications-and-researches/intersectoral-financial-flows',
  microFinanceStrategy: '/publications-and-researches/microfinance-strategy',
  // -------------------------------------------

  // -------------------------------------------Career
  career: '/career',
  vacancies: '/career/vacancies',
  internshipPrograms: '/career/internship-programs',
  // -------------------------------------------

  // -------------------------------------------Monetary Policy
  monetaryPolicy: '/monetary-policy',
  monetaryPolicyDirections: '/monetary-policy/directions-monetary-policy',
  forecastingPolicyAnalysisSystem: '/monetary-policy/forecasting-and-policy-analysis-system',
  monetaryPolicyDecisions: '/monetary-policy/monetary-policy-decisions',
  monetaryPolicyReview: '/monetary-policy/monetary-policy-review',
  monetaryPolicyTools: '/monetary-policy/monetary-policy-tools-and-money-market',
  // -------------------------------------------

  // -------------------------------------------Media
  media: '/media',
  mediaEvent: '/media/events',
  announcements: {
    list: '/media/announcements',
    detail: (slug: string) => `/media/announcements/${slug}`,
  },
  news: {
    list: '/media/news',
    detail: (slug: string) => `/media/news/${slug}`,
  },
  mediaInterviewsSpeech: '/media/interviews-speech',
  mediaRequests: '/media/media-requests',
  photoGallery: '/media/photo-gallery',
  videoGallery: '/media/video-gallery',
  cbar105: '/media/cbar-105-year',
  cbar105Event: '/media/cbar-105-year/event',
  cbar100: '/media/cbar-100-year',
  anniversaryCoin: '/media/cbar-100-year/anniversary-coin',
  anniversaryStamp: '/media/cbar-100-year/anniversary-postage-stamp',
  decree: '/media/cbar-100-year/decree',
  developmentPath: '/media/cbar-100-year/development-path',
  cbar100Photos: '/media/cbar-100-year/photo-gallery',
  cbar100Videos: '/media/cbar-100-year/video-gallery',
  trainingPress: '/media/cbar-100-year/training-press-tour',

  // -------------------------------------------

  // -------------------------------------------Market Actors
  marketActorsBanks: '/market-actors/banks',
  operatorBanks: '/market-actors/banks/operator-banks',
  marketActorsBokt: '/market-actors/bokt',
  creditUnions: '/market-actors/credit-unions',
  bankPaymentAgents: '/market-actors/bank-payment-agents',
  registrationSecurities: '/market-actors/registration-securities',
  meetShareholders: '/market-actors/meet-shareholders',
  informationIssuers: '/market-actors/information-issuers',
  stockExchange: '/market-actors/stock-exchange',
  depositoryCenter: '/market-actors/national-depository-center',
  investmentCompanies: '/market-actors/investment-companies',
  banksServicesInvestment: '/market-actors/banks-services-investment',
  clearingHouse: '/market-actors/clearing-house',
  equityFundManager: '/market-actors/equity-fund-manager',
  qualificationCertificates: '/market-actors/qualification-certificates',
  informationMemorandums: '/market-actors/information-memorandums',
  licensingProcesses: '/market-actors/licensing-processes',
  investmentSecurities: '/market-actors/investment-securities',
  insurers: '/market-actors/insurers-and-reinsurers',
  insuranceIntermediaries: '/market-actors/insurance-intermediaries',
  foreignInsuranceBrokers: '/market-actors/foreign-insurance-brokers',
  lossAdjusters: '/market-actors/loss-adjusters',
  actuaries: '/market-actors/actuaries',
  attestation: '/market-actors/attestation',
  electronMoneyInstitutions: '/market-actors/electron-money-institutions',
  paymentInstitutions: '/market-actors/payment-institutions',
  paymentSystemOperations: '/market-actors/payment-system-operators',
  paymentAgents: '/market-actors/payment-agents',
  postalCommunication: '/market-actors/postal-communication',
  currencyExchangeOffices: '/market-actors/currency-exchange-offices',
  supervisoryActionsImposed: '/market-actors/supervisory-actions-imposed',
  // -------------------------------------------

  // -------------------------------------------Payment Systems

  paymentSystem: '/payment-systems',
  settlementSystem: '/payment-systems/settlement-system',
  clearingSettlementSystem: '/payment-systems/clearing-settlement-system',
  aniPaymentSystem: {
    detail: '/payment-systems/ani-payment-system',
    module: (slug: string) => `/payment-systems/ani-payment-system/${slug}`,
  },
  interbankCardCenter: '/payment-systems/interbank-card-center',
  hop: '/payment-systems/hop',
  reglamentsTariffs: '/payment-systems/reglaments-and-tariffs',
  participants: '/payment-systems/participants',
  iso20022: '/payment-systems/ISO20022',
  iban: '/payment-systems/iban',
  governmentPrograms: '/payment-systems/government-programs',
  digitalPaymentStrategy: '/payment-systems/digital-payment-strategy',
  nominations: '/payment-systems/nominations',
  payWithAniPay: '/payment-systems/pay-by-anipay-and-win-2021',
  payWithCard2020: '/payment-systems/pay-by-card-win-by-card-2020',
  payWithCard2019: '/payment-systems/pay-by-card-win-by-card-2019',
  payWithVisa: '/payment-systems/pay-with-visa-and-earn',
  legalBasisPaymentSystem: '/payment-systems/legal-basis-payment-system',
  oversightSystemicallyBanks: '/payment-systems/oversight-systemically-banks',
  oversightPaymentInstruments: '/payment-systems/oversight-payment-instruments',
  moneyTransferSystems: '/payment-systems/money-transfer-systems',
  serviceCenterProssingActivities: '/payment-systems/service-center-prossing-activities',
  digitalPaymentsOverview: '/payment-systems/digital-payments-overview',
  digitalPaymentsInfographic: '/payment-systems/digital-payments-infographic',
  // -------------------------------------------

  // -------------------------------------------Consumer and investor rights
  consumerRights: '/consumer-rights',
  applyCentralBank: '/consumer-rights/apply-central-bank',
  complaintIndex: '/consumer-rights/complaint-index',
  documents: '/consumer-rights/documents',
  consumerEvents: '/consumer-rights/events',
  newsletter: '/consumer-rights/newsletter',
  statisticsCitizensAppeals: '/consumer-rights/statistics-citizens-appeals',
  digitalFraudStatistics: '/consumer-rights/digital-fraud-statistics',
  // -------------------------------------------

  // -------------------------------------------Exchange Rates
  exchangeRates: '/exchange-rate',
  // -------------------------------------------

  // -------------------------------------------Information Disclosure Schedule
  infoSchedule: '/information-disclosure-schedule',
  // -------------------------------------------

  // -------------------------------------------MEAS
  meas: '/meas',
  aboutMeas: '/meas/about-meas',

  // -------------------------------------------

  // -------------------------------------------Financial Stability
  financialStability: '/financial-stability',
  financialStabilityReport: '/financial-stability/financial-stability-report',
  macroprudentialPolicyFramework: '/financial-stability/macroprudential-policy-framework',
  financialInstitutions: '/financial-stability/financial-institutions',
  surveyLendingFinancing: '/financial-stability/survey-lending-financing',
  roadmapSustainableFinance: '/financial-stability/roadmap-sustainable-finance',
  greenTaxonomy: '/financial-stability/green-taxonomy',
  regulationControl: '/financial-stability/regulation-control',
  disclosures: '/financial-stability/disclosures',
  internationalCooperationInitiatives: '/financial-stability/international-cooperation-initiatives',
  financialStabilityEvents: '/financial-stability/events',
  // -------------------------------------------

  // -------------------------------------------National Currency
  currencyCirculation: '/national-currency/currency-in-circulation',
  currencyCirculationBanknotes: '/national-currency/currency-in-circulation/banknotes',
  currencyCirculationCoins: '/national-currency/currency-in-circulation/coins',
  currencyWithDrawnCirculation: '/national-currency/currency-withdrawn-circulation',
  currencyWithDrawnCirculationBanknotes:
    '/national-currency/currency-withdrawn-circulation/banknotes',
  currencyWithDrawnCirculationCoins: '/national-currency/currency-withdrawn-circulation/coins',
  historyCurrency: '/national-currency/currency-withdrawn-circulation/history-currency',
  commemorativeCurrency: '/national-currency/moneymarks/coins?category=2',
  commemorativeSalesAgents: '/national-currency/moneymarks/sales-agents',
  commemorativeCurrencyCoin: {
    list: '/national-currency/moneymarks/coins/inner',
    detail: (id: number) => `/national-currency/moneymarks/coins/detail/${id}`,
  },
  commemorativeCurrencyPaper: {
    list: '/national-currency/moneymarks/banknote',
    detail: (slug: string) => `/national-currency/moneymarks/banknote/${slug}`,
  },
  investmentCoins: '/national-currency/investment-coins',
  investmentCoinsInner: {
    list: '/national-currency/investment-coins/coins',
    detail: (slug: string) => `/national-currency/investment-coins/coins/${slug}`,
  },
  investmentSalesAgents: '/national-currency/investment-coins/sales-agents',
  changingCurrency: '/national-currency/changing-currency',
  counterfeitMoney: '/national-currency/counterfeit-money',
  currencyLegislation: '/national-currency/currency-legislation',
  cashCirculation: '/national-currency/cash-circulation',

  // -------------------------------------------

  // ------------------------------------------- Nakhcivan
  nakhcivanArOffice: '/nakhchivan-ar-office',
  // --------------
  // -------------------------------------------Yield Curve
  yieldCurve: '/yield-curve',
  // -------------------------------------------

  // -------------------------------------------Money Market
  moneyMarket: '/money-market',
  // -------------------------------------------

  // -------------------------------------------Site map
  siteMap: '/sitemap',
  // -------------------------------------------
};
