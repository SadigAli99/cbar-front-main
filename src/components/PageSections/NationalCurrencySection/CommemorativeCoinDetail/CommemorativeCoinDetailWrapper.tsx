import React from 'react';

import { speciaCoinDetailData } from '@/assets/mockdata/nationalBankNotesData';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import CommemorativeCoinDetail from './CommemorativeCoinDetail';
import { CommemorativeCoinDetailInterface } from './models';

const CommemorativeCoinDetailWrapper = async () => {
  const data: CommemorativeCoinDetailInterface = speciaCoinDetailData;
  const { navbarLinksData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <CommemorativeCoinDetail
      data={data}
      breadCrumb={navbarLinksData}
      titleHome={titleMap['home']}
      titleCoin={titleMap['commemorativeCurrencyCoin']}
    />
  );
};

export default CommemorativeCoinDetailWrapper;
