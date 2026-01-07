import { ROUTES } from '@/lib/routes';

import { buildTitleMap } from './getAllTitles';

export interface MenuItem {
  id: number;
  title: string;
  url?: string;
  children?: MenuItem[];
}

export type HeaderData = {
  headerLinksData: MenuItem[];
  navbarLinksData: MenuItem[];
  footerLinksData: MenuItem[];
  asideMenuData: MenuItem[];
};

export async function getHeaderData(): Promise<HeaderData> {
  const titleMap = await buildTitleMap();
  const headerLinksData: MenuItem[] = [
    {
      id: 1,
      title: titleMap['about'],
      url: ROUTES.about,
      children: [
        {
          id: 101,
          title: titleMap['history'],
          url: ROUTES.history,
        },
        {
          id: 102,
          title: titleMap['organizationalStructure'],
          url: ROUTES.organizationalStructure,
        },
        {
          id: 103,
          title: titleMap['management'],
          url: ROUTES.management.list,
          children: [
            {
              id: 1031,
              title: titleMap['managementBoard'],
              url: ROUTES.management.list,
            },
            {
              id: 1032,
              title: titleMap['leadership'],
              url: ROUTES.leadership.list,
            },
            {
              id: 1033,
              title: titleMap['formerChairmen'],
              url: ROUTES.formerChairman,
            },
          ],
        },
        {
          id: 104,
          title: titleMap['missionValues'],
          url: ROUTES.missionValues,
        },
        {
          id: 105,
          title: titleMap['contact'],
          url: ROUTES.contact,
        },
      ],
    },
    {
      id: 2,
      title: titleMap['statistics'],
      url: ROUTES.statistics,
      children: [
        {
          id: 201,
          title: titleMap['statisticalBulletin'],
          url: ROUTES.statisticalBulletin,
        },
        {
          id: 202,
          title: titleMap['macroeconomicStatistics'],
          url: ROUTES.macroeconomicIndicators,
        },
        {
          id: 203,
          title: titleMap['monetaryStatistics'],
          url: ROUTES.monetaryIndicators,
        },
        {
          id: 204,
          title: titleMap['externalStatistics'],
          url: ROUTES.externalSector,
        },
        {
          id: 205,
          title: titleMap['financialSectorStatistics'],
          url: ROUTES.creditInstitutions,
          children: [
            {
              id: 2051,
              title: titleMap['creditInstitutionsStatistics'],
              url: ROUTES.creditInstitutions,
            },
            {
              id: 2052,
              title: titleMap['statisticsInsurance'],
              url: ROUTES.statisticsInsurance,
            },
            {
              id: 2053,
              title: titleMap['statisticsCapitalMarket'],
              url: ROUTES.statisticsCapitalMarket,
            },
          ],
        },
        {
          id: 206,
          title: titleMap['statisticsPaymentSystem'],
          url: ROUTES.statisticsPaymentSystem,
        },
        {
          id: 207,
          title: titleMap['interactiveStatisticalDatabase'],
          url: 'https://navigation.e-cbar.az/',
        },
        {
          id: 208,
          title: titleMap['statisticalReleases'],
          url: ROUTES.statisticalReleases,
        },
        {
          id: 209,
          title: titleMap['statisticsDataRevision'],
          url: ROUTES.statisticsDataRevision,
        },
        {
          id: 210,
          title: titleMap['statisticsMethodology'],
          url: ROUTES.statisticsMethodology,
        },
        {
          id: 211,
          title: titleMap['nsdp'],
          url: ROUTES.nsdp,
        },
      ],
    },
    {
      id: 3,
      title: titleMap['publicationsResearches'],
      url: ROUTES.publicationsResearches,
      children: [
        {
          id: 301,
          title: titleMap['annualReports'],
          url: ROUTES.annualReports,
        },
        {
          id: 302,
          title: titleMap['riskBasedSupervisionCbar'],
          url: ROUTES.riskBasedSupervisionCbar,
        },
        {
          id: 303,
          title: titleMap['supervisionRoadmapCbar'],
          url: ROUTES.supervisionRoadmapCbar,
        },
        {
          id: 304,
          title: titleMap['financeCybersecurity'],
          url: ROUTES.financeCybersecurity,
        },
        {
          id: 305,
          title: titleMap['workingPaperSeries'],
          url: ROUTES.workingPaperSeries,
        },
        {
          id: 306,
          title: titleMap['econometricModels'],
          url: ROUTES.econometricModels,
        },
        {
          id: 307,
          title: titleMap['intersectoralFinancialFlows'],
          url: ROUTES.intersectoralFinancialFlows,
        },
        {
          id: 308,
          title: titleMap['microFinanceStrategy'],
          url: ROUTES.microFinanceStrategy,
        },
      ],
    },
  ];

  const navbarLinksData: MenuItem[] = [
    {
      id: 4,
      title: titleMap['monetaryPolicy'],
      url: ROUTES.monetaryPolicy,
      children: [
        {
          id: 401,
          title: titleMap['monetaryPolicyReview'],
          url: ROUTES.monetaryPolicyReview,
        },
        {
          id: 402,
          title: titleMap['monetaryPolicyDirections'],
          url: ROUTES.monetaryPolicyDirections,
        },
        {
          id: 403,
          title: titleMap['monetaryPolicyDecisions'],
          url: ROUTES.monetaryPolicyDecisions,
        },
        {
          id: 404,
          title: titleMap['forecastingPolicyAnalysisSystem'],
          url: ROUTES.forecastingPolicyAnalysisSystem,
        },
        {
          id: 405,
          title: titleMap['monetaryPolicyTools'],
          url: ROUTES.monetaryPolicyTools,
        },
      ],
    },
    {
      id: 5,
      title: titleMap['financialStability'],
      url: ROUTES.financialStability,
      children: [
        {
          id: 501,
          title: titleMap['aboutFinancialStability'],
          url: ROUTES.financialStability,
        },
        {
          id: 502,
          title: titleMap['financialStabilityReport'],
          url: ROUTES.financialStabilityReport,
        },
        {
          id: 503,
          title: titleMap['macroprudentialPolicy'],
          url: ROUTES.macroprudentialPolicyFramework,
          children: [
            {
              id: 5031,
              title: titleMap['macroprudentialPolicyFramework'],
              url: ROUTES.macroprudentialPolicyFramework,
            },
            {
              id: 5032,
              title: titleMap['financialInstitutions'],
              url: ROUTES.financialInstitutions,
            },
          ],
        },
        {
          id: 504,
          title: titleMap['surveyLendingFinancing'],
          url: ROUTES.surveyLendingFinancing,
        },
        {
          id: 505,
          title: titleMap['sustainableFinance'],
          url: ROUTES.roadmapSustainableFinance,
          children: [
            {
              id: 5051,
              title: titleMap['roadmapSustainableFinance'],
              url: ROUTES.roadmapSustainableFinance,
            },
            {
              id: 5052,
              title: titleMap['greenTaxonomy'],
              url: ROUTES.greenTaxonomy,
            },
            {
              id: 5053,
              title: titleMap['regulationControl'],
              url: ROUTES.regulationControl,
            },
            {
              id: 5054,
              title: titleMap['disclosures'],
              url: ROUTES.disclosures,
            },
            {
              id: 5055,
              title: titleMap['internationalCooperationInitiatives'],
              url: ROUTES.internationalCooperationInitiatives,
            },
            {
              id: 5056,
              title: titleMap['financialStabilityEvents'],
              url: ROUTES.financialStabilityEvents,
            },
          ],
        },
      ],
    },
    {
      id: 6,
      title: titleMap['marketParticipants'],
      url: ROUTES.marketActorsBanks,
      children: [
        {
          id: 601,
          title: titleMap['creditInstitutionsMarketActors'],
          url: ROUTES.marketActorsBanks,
          children: [
            {
              id: 6011,
              title: titleMap['marketActorsBanks'],
              url: ROUTES.marketActorsBanks,
              children: [
                {
                  id: 60111,
                  title: titleMap['operatorBanks'],
                  url: ROUTES.operatorBanks,
                },
              ],
            },
            {
              id: 6012,
              title: titleMap['marketActorsBokt'],
              url: ROUTES.marketActorsBokt,
            },
            {
              id: 6013,
              title: titleMap['creditUnions'],
              url: ROUTES.creditUnions,
            },
            {
              id: 6014,
              title: titleMap['bankPaymentAgents'],
              url: ROUTES.bankPaymentAgents,
            },
          ],
        },
        {
          id: 602,
          title: titleMap['marketActorsCapitalMarket'],
          url: ROUTES.registrationSecurities,
          children: [
            {
              id: 6021,
              title: titleMap['issuers'],
              url: ROUTES.registrationSecurities,
              children: [
                {
                  id: 60211,
                  title: titleMap['registrationSecurities'],
                  url: ROUTES.registrationSecurities,
                },
                {
                  id: 60212,
                  title: titleMap['meetShareholders'],
                  url: ROUTES.meetShareholders,
                },
                {
                  id: 60213,
                  title: titleMap['informationIssuers'],
                  url: ROUTES.informationIssuers,
                },
              ],
            },
            {
              id: 6022,
              title: titleMap['stockExchange'],
              url: ROUTES.stockExchange,
            },
            {
              id: 6023,
              title: titleMap['depositoryCenter'],
              url: ROUTES.depositoryCenter,
            },
            {
              id: 6024,
              title: titleMap['investmentCompanies'],
              url: ROUTES.investmentCompanies,
            },
            {
              id: 6025,
              title: titleMap['banksServicesInvestment'],
              url: ROUTES.banksServicesInvestment,
            },
            {
              id: 6026,
              title: titleMap['clearingHouse'],
              url: ROUTES.clearingHouse,
            },
            {
              id: 6027,
              title: titleMap['equityFundManager'],
              url: ROUTES.equityFundManager,
            },
            {
              id: 6028,
              title: titleMap['qualificationCertificates'],
              url: ROUTES.qualificationCertificates,
            },
            {
              id: 6029,
              title: titleMap['informationMemorandums'],
              url: ROUTES.informationMemorandums,
            },
            {
              id: 6030,
              title: titleMap['licensingProcesses'],
              url: ROUTES.licensingProcesses,
            },
            {
              id: 6031,
              title: titleMap['investmentSecurities'],
              url: ROUTES.investmentSecurities,
            },
          ],
        },
        {
          id: 603,
          title: titleMap['marketActorsInsurance'],
          url: ROUTES.insurers,
          children: [
            {
              id: 6031,
              title: titleMap['insurers'],
              url: ROUTES.insurers,
            },
            {
              id: 6032,
              title: titleMap['insuranceIntermediaries'],
              url: ROUTES.insuranceIntermediaries,
            },
            {
              id: 6033,
              title: titleMap['foreignInsuranceBrokers'],
              url: ROUTES.foreignInsuranceBrokers,
            },
            {
              id: 6034,
              title: titleMap['lossAdjusters'],
              url: ROUTES.lossAdjusters,
            },
            {
              id: 6035,
              title: titleMap['actuaries'],
              url: ROUTES.actuaries,
            },
            {
              id: 6036,
              title: titleMap['attestation'],
              url: ROUTES.attestation,
            },
          ],
        },
        {
          id: 604,
          title: titleMap['marketActorsPayments'],
          url: ROUTES.electronMoneyInstitutions,
          children: [
            {
              id: 6041,
              title: titleMap['electronMoneyInstitutions'],
              url: ROUTES.electronMoneyInstitutions,
            },
            {
              id: 6042,
              title: titleMap['paymentInstitutions'],
              url: ROUTES.paymentInstitutions,
            },
            {
              id: 6043,
              title: titleMap['paymentSystemOperations'],
              url: ROUTES.paymentSystemOperations,
            },
            {
              id: 6044,
              title: titleMap['paymentAgents'],
              url: ROUTES.paymentAgents,
            },
          ],
        },
        {
          id: 605,
          title: titleMap['postalCommunication'],
          url: ROUTES.postalCommunication,
        },
        {
          id: 606,
          title: titleMap['currencyExchangeOffices'],
          url: ROUTES.currencyExchangeOffices,
        },
        {
          id: 607,
          title: titleMap['supervisoryActionsImposed'],
          url: ROUTES.supervisoryActionsImposed,
        },
      ],
    },
    {
      id: 7,
      title: titleMap['paymentSystem'],
      url: ROUTES.paymentSystem,
      children: [
        {
          id: 701,
          title: titleMap['settlementSystem'],
          url: ROUTES.settlementSystem,
          children: [
            {
              id: 7011,
              title: titleMap['realTimeSettlementSystem'],
              url: ROUTES.settlementSystem,
            },
            {
              id: 7012,
              title: titleMap['clearingSettlementSystem'],
              url: ROUTES.clearingSettlementSystem,
            },
            {
              id: 7013,
              title: titleMap['aniPaymentSystem'],
              url: ROUTES.aniPaymentSystem.detail,
            },
            {
              id: 7014,
              title: titleMap['interbankCardCenter'],
              url: ROUTES.interbankCardCenter,
            },
            {
              id: 7015,
              title: titleMap['hop'],
              url: ROUTES.hop,
            },
          ],
        },
        {
          id: 702,
          title: titleMap['reglamentsTariffs'],
          url: ROUTES.reglamentsTariffs,
        },
        {
          id: 703,
          title: titleMap['participants'],
          url: ROUTES.participants,
        },
        {
          id: 704,
          title: titleMap['paymentSystemStandards'],
          url: ROUTES.iso20022,
          children: [
            {
              id: 7041,
              title: titleMap['iso20022'],
              url: ROUTES.iso20022,
            },
            {
              id: 7042,
              title: titleMap['iban'],
              url: ROUTES.iban,
            },
          ],
        },
        {
          id: 705,
          title: titleMap['developmentDigitalPayments'],
          url: ROUTES.governmentPrograms,
          children: [
            {
              id: 7051,
              title: titleMap['governmentPrograms'],
              url: ROUTES.governmentPrograms,
            },
            {
              id: 7052,
              title: titleMap['digitalPaymentStrategy'],
              url: ROUTES.digitalPaymentStrategy,
            },
            {
              id: 7053,
              title: titleMap['nominations'],
              url: ROUTES.nominations,
            },
            {
              id: 7054,
              title: titleMap['lotteryCampaigns'],
              url: ROUTES.payWithCard2020,
              children: [
                {
                  id: 70541,
                  title: titleMap['payWithAniPay2021'],
                  url: ROUTES.payWithAniPay,
                },
                {
                  id: 70542,
                  title: titleMap['payWithCard2020'],
                  url: ROUTES.payWithCard2020,
                },
                {
                  id: 70543,
                  title: titleMap['payWithCard2019'],
                  url: ROUTES.payWithCard2019,
                },
                {
                  id: 70544,
                  title: titleMap['payWithVisa'],
                  url: ROUTES.payWithVisa,
                },
              ],
            },
          ],
        },
        {
          id: 706,
          title: titleMap['paymentSystemsControl'],
          url: ROUTES.legalBasisPaymentSystem,
          children: [
            {
              id: 7061,
              title: titleMap['legalBasisPaymentSystem'],
              url: ROUTES.legalBasisPaymentSystem,
            },
            {
              id: 7062,
              title: titleMap['oversightSystemicallyBanks'],
              url: ROUTES.oversightSystemicallyBanks,
            },
            {
              id: 7063,
              title: titleMap['oversightPaymentInstruments'],
              url: ROUTES.oversightPaymentInstruments,
            },
            {
              id: 7064,
              title: titleMap['moneyTransferSystems'],
              url: ROUTES.moneyTransferSystems,
            },
            {
              id: 7065,
              title: titleMap['serviceCenterProssingActivities'],
              url: ROUTES.serviceCenterProssingActivities,
            },
          ],
        },
        {
          id: 707,
          title: titleMap['overviewInfographics'],
          url: ROUTES.digitalPaymentsInfographic,
          children: [
            {
              id: 7071,
              title: titleMap['digitalPaymentsOverview'],
              url: ROUTES.digitalPaymentsOverview,
            },
            {
              id: 7072,
              title: titleMap['digitalPaymentsInfographic'],
              url: ROUTES.digitalPaymentsInfographic,
            },
          ],
        },
      ],
    },
    {
      id: 8,
      title: titleMap['legalActs'],
      url: ROUTES.legalActs,
      children: [
        {
          id: 801,
          title: titleMap['legalBasisCentralBank'],
          url: ROUTES.legalFramework,
        },
        {
          id: 802,
          title: titleMap['creditInstitutionsLegalActs'],
          url: ROUTES.creditInstitutionLaw,
          children: [
            {
              id: 8021,
              title: titleMap['creditInstitutionLaw'],
              url: ROUTES.creditInstitutionLaw,
            },
            {
              id: 8022,
              title: titleMap['creditInstitutionPresidentacts'],
              url: ROUTES.creditInstitutionPresidentacts,
            },
            {
              id: 8023,
              title: titleMap['creditInstitutionCabinetministersacts'],
              url: ROUTES.creditInstitutionCabinetministersacts,
            },
            {
              id: 8024,
              title: titleMap['creditInstitutionRegulation'],
              url: ROUTES.creditInstitutionRegulation,
            },
          ],
        },
        {
          id: 803,
          title: titleMap['legalActsPayment'],
          url: ROUTES.paymentsLaw,
          children: [
            {
              id: 8031,
              title: titleMap['paymentsLaw'],
              url: ROUTES.paymentsLaw,
            },
            {
              id: 8032,
              title: titleMap['paymentsRegulation'],
              url: ROUTES.paymentsRegulation,
            },
          ],
        },
        {
          id: 804,
          title: titleMap['capitalMarketLegalActs'],
          url: ROUTES.capitalmarketLaw,
          children: [
            {
              id: 8041,
              title: titleMap['capitalmarketLaw'],
              url: ROUTES.capitalmarketLaw,
            },
            {
              id: 8042,
              title: titleMap['capitalmarketPresidentacts'],
              url: ROUTES.capitalmarketPresidentacts,
            },
            {
              id: 8043,
              title: titleMap['capitalmarketCabinetministersacts'],
              url: ROUTES.capitalmarketCabinetministersacts,
            },
            {
              id: 8044,
              title: titleMap['capitalmarketRegulation'],
              url: ROUTES.capitalmarketRegulation,
            },
          ],
        },
        {
          id: 805,
          title: titleMap['insuranceLegalActs'],
          url: ROUTES.insuranceLaw,
          children: [
            {
              id: 8051,
              title: titleMap['insuranceLaw'],
              url: ROUTES.insuranceLaw,
            },
            {
              id: 8052,
              title: titleMap['insurancePresidentacts'],
              url: ROUTES.insurancePresidentacts,
            },
            {
              id: 8053,
              title: titleMap['insuranceCabinetministersacts'],
              url: ROUTES.insuranceCabinetministersacts,
            },
            {
              id: 8054,
              title: titleMap['insuranceRegulation'],
              url: ROUTES.insuranceRegulation,
            },
          ],
        },
        {
          id: 806,
          title: titleMap['currencyRegulation'],
          url: ROUTES.currencyregulationLaw,
          children: [
            {
              id: 8061,
              title: titleMap['currencyregulationLaw'],
              url: ROUTES.currencyregulationLaw,
            },
            {
              id: 8062,
              title: titleMap['currencyregulationRegulation'],
              url: ROUTES.currencyregulationRegulation,
            },
          ],
        },
        {
          id: 807,
          title: titleMap['legalActsStatistics'],
          url: ROUTES.legalActsStatistics,
        },
        {
          id: 808,
          title: titleMap['legalActsMethodologicaldocuments'],
          url: ROUTES.legalActsMethodologicaldocuments,
        },
        {
          id: 809,
          title: titleMap['otherLegalActs'],
          url: ROUTES.othersCodesotherlaws,
          children: [
            {
              id: 8091,
              title: titleMap['othersCodesotherlaws'],
              url: ROUTES.othersCodesotherlaws,
            },
            {
              id: 8092,
              title: titleMap['othersPresidentacts'],
              url: ROUTES.othersPresidentacts,
            },
            {
              id: 8093,
              title: titleMap['othersCabinetministersacts'],
              url: ROUTES.othersCabinetministersacts,
            },
            {
              id: 8094,
              title: titleMap['othersRegulation'],
              url: ROUTES.othersRegulation,
            },
          ],
        },
      ],
    },
    {
      id: 9,
      title: titleMap['nationalBanknotes'],
      url: ROUTES.currencyCirculation,
      children: [
        {
          id: 91,
          title: titleMap['currencyCirculation'],
          url: ROUTES.currencyCirculation,
          children: [
            {
              id: 911,
              title: titleMap['currencyCirculationBanknotes'],
              url: ROUTES.currencyCirculationBanknotes,
            },
            {
              id: 912,
              title: titleMap['currencyCirculationCoins'],
              url: ROUTES.currencyCirculationCoins,
            },
          ],
        },
        {
          id: 92,
          title: titleMap['currencyWithDrawnCirculation'],
          url: ROUTES.currencyWithDrawnCirculation,
          children: [
            {
              id: 921,
              title: titleMap['currencyWithDrawnCirculationBanknotes'],
              url: ROUTES.currencyWithDrawnCirculationBanknotes,
            },
            {
              id: 922,
              title: titleMap['currencyWithDrawnCirculationCoins'],
              url: ROUTES.currencyWithDrawnCirculationCoins,
            },
            {
              id: 923,
              title: titleMap['historyCurrency'],
              url: ROUTES.historyCurrency,
            },
          ],
        },
        {
          id: 93,
          title: titleMap['commemorativeCurrency'],
          url: ROUTES.commemorativeCurrency,
          children: [
            {
              id: 931,
              title: titleMap['commemorativeCurrencyPaper'],
              url: ROUTES.commemorativeCurrencyPaper.list,
            },
            {
              id: 932,
              title: titleMap['commemorativeCurrencyCoin'],
              url: ROUTES.commemorativeCurrencyCoin.list,
            },
            {
              id: 933,
              title: titleMap['commemorativeSalesAgents'],
              url: ROUTES.commemorativeSalesAgents,
            },
          ],
        },
        {
          id: 94,
          title: titleMap['investmentCoins'],
          url: ROUTES.investmentCoins,
          children: [
            {
              id: 941,
              title: titleMap['investmentCoinsInner'],
              url: ROUTES.investmentCoinsInner.list,
            },
            {
              id: 942,
              title: titleMap['investmentSalesAgents'],
              url: ROUTES.investmentSalesAgents,
            },
          ],
        },
        {
          id: 95,
          title: titleMap['changingCurrency'],
          url: ROUTES.changingCurrency,
        },
        {
          id: 96,
          title: titleMap['cashCirculation'],
          url: ROUTES.cashCirculation,
        },
        {
          id: 98,
          title: titleMap['counterfeitMoney'],
          url: ROUTES.counterfeitMoney,
        },
        {
          id: 905,
          title: titleMap['currencyLegislation'],
          url: ROUTES.currencyLegislation,
        },
      ],
    },
  ];

  const footerLinksData: MenuItem[] = [
    {
      id: 1,
      title: titleMap['monetaryPolicy'],
      children: [
        {
          id: 101,
          title: titleMap['monetaryPolicyReview'],
          url: ROUTES.monetaryPolicyReview,
        },
        {
          id: 102,
          title: titleMap['monetaryPolicyDirections'],
          url: ROUTES.monetaryPolicyDirections,
        },
        {
          id: 103,
          title: titleMap['monetaryPolicyDecisions'],
          url: ROUTES.monetaryPolicyDecisions,
        },
        {
          id: 104,
          title: titleMap['forecastingPolicyAnalysisSystem'],
          url: ROUTES.forecastingPolicyAnalysisSystem,
        },
        {
          id: 105,
          title: titleMap['monetaryPolicyTools'],
          url: ROUTES.monetaryPolicyTools,
        },
      ],
    },
    {
      id: 2,
      title: titleMap['paymentSystem'],
      url: ROUTES.paymentSystem,
      children: [
        { id: 201, title: titleMap['settlementSystem'], url: ROUTES.settlementSystem },
        { id: 202, title: titleMap['reglamentsTariffs'], url: ROUTES.reglamentsTariffs },
        { id: 203, title: titleMap['participants'], url: ROUTES.participants },
        { id: 204, title: titleMap['iso20022'], url: ROUTES.iso20022 },
        { id: 205, title: titleMap['governmentPrograms'], url: ROUTES.governmentPrograms },
        {
          id: 206,
          title: titleMap['legalBasisPaymentSystem'],
          url: ROUTES.legalBasisPaymentSystem,
        },
        {
          id: 207,
          title: titleMap['digitalPaymentsInfographic'],
          url: ROUTES.digitalPaymentsInfographic,
        },
      ],
    },
    {
      id: 3,
      title: titleMap['nationalBanknotes'],
      url: ROUTES.currencyCirculation,
      children: [
        { id: 301, title: titleMap['historyCurrency'], url: ROUTES.historyCurrency },
        { id: 302, title: titleMap['currencyCirculation'], url: ROUTES.currencyCirculation },
        { id: 303, title: titleMap['commemorativeCurrency'], url: ROUTES.commemorativeCurrency },
        {
          id: 304,
          title: titleMap['currencyWithDrawnCirculation'],
          url: ROUTES.currencyWithDrawnCirculation,
        },
        { id: 305, title: titleMap['currencyLegislation'], url: ROUTES.currencyLegislation },
        { id: 306, title: titleMap['cashCirculation'], url: ROUTES.cashCirculation },
        { id: 307, title: titleMap['counterfeitMoney'], url: ROUTES.counterfeitMoney },
      ],
    },
    {
      id: 4,
      title: titleMap['statistics'],
      url: ROUTES.statistics,
      children: [
        { id: 401, title: titleMap['statisticalBulletin'], url: ROUTES.statisticalBulletin },
        {
          id: 402,
          title: titleMap['macroeconomicStatistics'],
          url: ROUTES.macroeconomicIndicators,
        },
        { id: 403, title: titleMap['monetaryStatistics'], url: ROUTES.monetaryIndicators },
        { id: 404, title: titleMap['externalStatistics'], url: ROUTES.externalSector },
        { id: 405, title: titleMap['financialSectorStatistics'], url: ROUTES.creditInstitutions },
        {
          id: 406,
          title: titleMap['statisticsPaymentSystem'],
          url: ROUTES.statisticsPaymentSystem,
        },
        {
          id: 407,
          title: titleMap['statisticalReleases'],
          url: ROUTES.statisticalReleases,
        },
      ],
    },
    {
      id: 5,
      title: titleMap['publicationsResearches'],
      url: ROUTES.publicationsResearches,
      children: [
        {
          id: 501,
          title: titleMap['annualReports'],
          url: ROUTES.annualReports,
        },
        {
          id: 502,
          title: titleMap['riskBasedSupervisionCbar'],
          url: ROUTES.riskBasedSupervisionCbar,
        },
        {
          id: 503,
          title: titleMap['supervisionRoadmapCbar'],
          url: ROUTES.supervisionRoadmapCbar,
        },
        {
          id: 504,
          title: titleMap['financeCybersecurity'],
          url: ROUTES.financeCybersecurity,
        },
        {
          id: 505,
          title: titleMap['workingPaperSeries'],
          url: ROUTES.workingPaperSeries,
        },
        {
          id: 506,
          title: titleMap['econometricModels'],
          url: ROUTES.econometricModels,
        },
        {
          id: 507,
          title: titleMap['intersectoralFinancialFlows'],
          url: ROUTES.intersectoralFinancialFlows,
        },
        {
          id: 508,
          title: titleMap['microFinanceStrategy'],
          url: ROUTES.microFinanceStrategy,
        },
      ],
    },
  ];

  const asideMenuData: MenuItem[] = [
    {
      id: 10,
      title: titleMap['media'],
      url: ROUTES.media,
      children: [
        { id: 101, title: titleMap['news'], url: ROUTES.news.list },
        { id: 102, title: titleMap['announcements'], url: ROUTES.announcements.list },
        { id: 103, title: titleMap['interviewsSpeeches'], url: ROUTES.mediaInterviewsSpeech },
        { id: 104, title: titleMap['mediaRequests'], url: ROUTES.mediaRequests },
        { id: 105, title: titleMap['photoGallery'], url: ROUTES.photoGallery },
        { id: 106, title: titleMap['videoGallery'], url: ROUTES.videoGallery },
        {
          id: 17,
          title: titleMap['mediaEvent'],
          url: ROUTES.mediaEvent,
          children: [
            {
              id: 172,
              title: titleMap['cbar105'],
              url: ROUTES.cbar105,
              children: [
                {
                  id: 1721,
                  title: titleMap['cbar105Inner'],
                  url: ROUTES.cbar105,
                },
                {
                  id: 1722,
                  title: titleMap['cbar105Event'],
                  url: ROUTES.cbar105Event,
                },
              ],
            },
            {
              id: 173,
              title: titleMap['cbar100'],
              url: ROUTES.cbar100,
              children: [
                {
                  id: 1731,
                  title: titleMap['decree'],
                  url: ROUTES.decree,
                },
                {
                  id: 1732,
                  title: titleMap['developmentPath'],
                  url: ROUTES.developmentPath,
                },
                { id: 1733, title: titleMap['anniversaryStamp'], url: ROUTES.anniversaryStamp },
                { id: 1734, title: titleMap['anniversaryCurrency'], url: ROUTES.anniversaryCoin },
                {
                  id: 1735,
                  title: titleMap['trainingPress'],
                  url: ROUTES.trainingPress,
                },
                { id: 1736, title: titleMap['cbar100Photos'], url: ROUTES.cbar100Photos },
                { id: 1737, title: titleMap['cbar100Videos'], url: ROUTES.cbar100Videos },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 11,
      title: titleMap['consumerRights'],
      url: ROUTES.consumerRights,
      children: [
        { id: 111, title: titleMap['applyCentralBank'], url: ROUTES.applyCentralBank },
        {
          id: 112,
          title: titleMap['statisticsCitizensAppeals'],
          url: ROUTES.statisticsCitizensAppeals,
        },
        { id: 113, title: titleMap['complaintIndex'], url: ROUTES.complaintIndex },
        { id: 114, title: titleMap['consumerEvents'], url: ROUTES.consumerEvents },
        { id: 115, title: titleMap['documents'], url: ROUTES.documents },
        {
          id: 116,
          title: titleMap['newsletter'],
          url: ROUTES.newsletter,
        },
        {
          id: 118,
          title: titleMap['digitalFraudStatistics'],
          url: ROUTES.digitalFraudStatistics,
        },
      ],
    },
    {
      id: 12,
      title: titleMap['strategy'],
      url: ROUTES.strategy,
      children: [
        {
          id: 121,
          title: titleMap['strategyInner'],
          url: ROUTES.strategy,
        },
        {
          id: 122,
          title: titleMap['strategyExecutionStatus'],
          url: ROUTES.strategyExecutionStatus,
        },
      ],
    },
    {
      id: 13,
      title: titleMap['financialLiteracy'],
      url: ROUTES.financialLiteracy,
      children: [
        {
          id: 131,
          title: titleMap['genInforFinancialLiteracy'],
          url: ROUTES.financialLiteracy,
        },
        {
          id: 132,
          title: titleMap['financialLiteracyEvents'],
          url: ROUTES.financialLiteracyEvents,
        },
        {
          id: 133,
          title: titleMap['financialLiteracyPortal'],
          url: ROUTES.financialLiteracyPortal,
        },
        {
          id: 134,
          title: titleMap['virtualEducationPlatform'],
          url: ROUTES.virtualEducationPlatform,
        },
        {
          id: 135,
          title: titleMap['financialInfoSearchSystem'],
          url: ROUTES.financialInfoSearchSystem,
        },
      ],
    },
    {
      id: 14,
      title: titleMap['internationalCooperation'],
      url: ROUTES.internationalCooperation,
      children: [
        {
          id: 141,
          title: titleMap['internationalOrganizations'],
          url: ROUTES.internationalOrganizations,
        },
        {
          id: 142,
          title: titleMap['internationalCentralBanks'],
          url: ROUTES.internationalCentralBanks,
        },
        {
          id: 143,
          title: titleMap['internationalEvents'],
          url: ROUTES.internationalEvents,
        },
        {
          id: 144,
          title: titleMap['internationalMembership'],
          url: ROUTES.internationalMembership,
        },
      ],
    },
    {
      id: 15,
      title: titleMap['career'],
      url: ROUTES.career,
      children: [
        { id: 151, title: titleMap['careerCentralBank'], url: ROUTES.career },
        { id: 152, title: titleMap['vacancies'], url: ROUTES.vacancies },
        {
          id: 153,
          title: titleMap['internshipPrograms'],
          url: ROUTES.internshipPrograms,
        },
      ],
    },
    {
      id: 16,
      title: titleMap['infoSchedule'],
      url: ROUTES.infoSchedule,
    },
    {
      id: 17,
      title: titleMap['faq'],
      url: ROUTES.faq,
    },
    {
      id: 18,
      title: titleMap['nakhcivanArOffice'],
      url: ROUTES.nakhcivanArOffice,
    },
    {
      id: 19,
      title: titleMap['financialTechnologies'],
      url: ROUTES.financialTechnologies,
      children: [
        {
          id: 191,
          title: titleMap['openBanking'],
          url: ROUTES.openBanking,
        },
        {
          id: 192,
          title: titleMap['specialRegulatoryRegime'],
          url: ROUTES.specialAdjustmentMode,
        },
        {
          id: 193,
          title: titleMap['kyc'],
          url: ROUTES.kyc,
        },
        {
          id: 194,
          title: titleMap['virtualAssets'],
          url: ROUTES.virtualAssets,
        },
        {
          id: 195,
          title: titleMap['digitalCurrency'],
          url: ROUTES.digitalCurrency,
        },
      ],
    },
    {
      id: 20,
      title: titleMap['meas'],
      url: ROUTES.meas,
      children: [
        {
          id: 201,
          title: titleMap['aboutMeas'],
          url: ROUTES.aboutMeas,
        },
        {
          id: 202,
          title: titleMap['measInner'],
          url: ROUTES.meas,
        },
      ],
    },
    {
      id: 21,
      title: titleMap['siteMap'],
      url: ROUTES.siteMap,
    },
  ];

  return {
    headerLinksData,
    navbarLinksData,
    footerLinksData,
    asideMenuData,
  };
}
