import React from 'react';

import { cashCirculationData } from '@/assets/mockdata/nationalBankNotesData';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import CashCirculation from './CashCirculation';
import { CashCirculationInterface } from './models';

const CashCirculationWrapper = async () => {
  const data: CashCirculationInterface = cashCirculationData;
  const titleMap = await buildTitleMap();
  const { navbarLinksData } = await getHeaderData();

  return (
    <CashCirculation
      data={data}
      breadCrumb={navbarLinksData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['cashCirculation']}
    />
  );
};

export default CashCirculationWrapper;
