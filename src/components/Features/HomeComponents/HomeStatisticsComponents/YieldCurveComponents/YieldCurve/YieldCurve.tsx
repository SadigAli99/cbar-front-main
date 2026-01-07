'use client';
import React, { useMemo } from 'react';
import { useLocale } from 'next-intl';

import { texts } from '@/assets/mockdata/words';

import { buildChartData } from '../utils/transformYieldData';
import { useSelectedDates } from '../utils/useSelectedDates';
import YieldCurveCalendar from '../YieldCurveCalendar/YieldCurveCalendar';
import type { ChartPoint, YieldCurve } from '../YieldCurveChart/models';
import YieldCurveChart from '../YieldCurveChart/YieldCurveChart';

import styles from './YieldCurve.module.scss';

const YieldCurve: React.FC<{ data: YieldCurve }> = ({ data }) => {
  const locale = useLocale();
  const { selectedDates, toggleDate } = useSelectedDates(data);

  const combinedData: ChartPoint[] = useMemo(
    () => buildChartData(data, selectedDates),
    [data, selectedDates],
  );

  return (
    <div className={styles['yieldCurve-container']}>
      <YieldCurveCalendar
        data={data}
        selectedDates={selectedDates}
        onDayClick={toggleDate}
        selectedLanguage={locale}
        linkText={texts.detailed}
      />
      <YieldCurveChart data={combinedData} selectedDates={selectedDates} />
    </div>
  );
};

export default YieldCurve;
