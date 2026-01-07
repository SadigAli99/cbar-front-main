import React from 'react';

import { investTokenCoinDetailData } from '@/assets/mockdata/nationalBankNotesData';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import InvestmentCoinsDetail from './InvestmentCoinsDetail';
import { InvestmentCoinDetailInterface } from './models';

const InvestmentCoinsDetailWrapper = async () => {
  const data: InvestmentCoinDetailInterface = investTokenCoinDetailData;
  const { navbarLinksData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <InvestmentCoinsDetail
      data={data}
      breadCrumb={navbarLinksData}
      titleHome={titleMap['home']}
      titleCoin={titleMap['investmentCoinsInner']}
    />
  );
};

export default InvestmentCoinsDetailWrapper;
