import React from 'react';

import { specialBanknoteDetailData } from '@/assets/mockdata/nationalBankNotesData';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import CommemorativeBanknoteDetail from './CommemorativeBanknoteDetail';
import { CommemorativeBanknoteDetailInterface } from './models';

const CommemorativeBanknoteDetailWrapper = async () => {
  const data: CommemorativeBanknoteDetailInterface = specialBanknoteDetailData;
  const { navbarLinksData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <CommemorativeBanknoteDetail
      data={data}
      breadCrumb={navbarLinksData}
      titleHome={titleMap['home']}
      titleBanknote={titleMap['commemorativeCurrencyPaper']}
    />
  );
};

export default CommemorativeBanknoteDetailWrapper;
