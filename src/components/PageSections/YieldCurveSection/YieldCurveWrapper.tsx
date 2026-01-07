import React from 'react';

import { yieldCurveData } from '@/assets/mockdata/yieldCurveData';
import { buildTitleMap } from '@/lib/getAllTitles';

import { YieldCurveInterface } from './models';
import YieldCurve from './YieldCurve';

const YieldCurveWrapper = async () => {
  const data: YieldCurveInterface = yieldCurveData;
  const titleMap = await buildTitleMap();
  return <YieldCurve data={data} titleHome={titleMap['home']} pageTitle={titleMap['yieldCurve']} />;
};

export default YieldCurveWrapper;
