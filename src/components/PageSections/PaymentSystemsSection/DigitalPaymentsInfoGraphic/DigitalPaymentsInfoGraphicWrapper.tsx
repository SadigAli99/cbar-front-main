import React from 'react';

import { digitalPaymentsInfographic } from '@/assets/mockdata/paymentSystemData';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import DigitalPaymentsInfoGraphic from './DigitalPaymentsInfoGraphic';
import { PaymentInfoGraphic } from './models';

const DigitalPaymentsInfoGraphicWrapper = async () => {
  const data: PaymentInfoGraphic = digitalPaymentsInfographic;
  const { navbarLinksData } = await getHeaderData();
  const titleMap = await buildTitleMap();
  return (
    <DigitalPaymentsInfoGraphic
      data={data}
      breadCrumb={navbarLinksData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['digitalPaymentsInfographic']}
    />
  );
};

export default DigitalPaymentsInfoGraphicWrapper;
