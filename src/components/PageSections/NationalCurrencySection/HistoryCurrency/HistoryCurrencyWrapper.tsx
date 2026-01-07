import React from 'react';

import { currencyHistoryData } from '@/assets/mockdata/nationalBankNotesData';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import HistoryCurrency from './HistoryCurrency';
import { HistoryCurrencyInterface } from './models';

const HistoryCurrencyWrapper = async () => {
  const data: HistoryCurrencyInterface[] = currencyHistoryData;
  const { navbarLinksData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <HistoryCurrency
      data={data}
      breadCrumb={navbarLinksData}
      pageTitle={titleMap['historyCurrency']}
      titleHome={titleMap['home']}
    />
  );
};

export default HistoryCurrencyWrapper;
