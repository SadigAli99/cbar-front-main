'use client';
import React, { useMemo } from 'react';
import Link from 'next/link';
import { useLocale } from 'next-intl';

import { buildChartData } from '@/components/Features/HomeComponents/HomeStatisticsComponents/YieldCurveComponents/utils/transformYieldData';
import { useSelectedDates } from '@/components/Features/HomeComponents/HomeStatisticsComponents/YieldCurveComponents/utils/useSelectedDates';
import YieldCurveCalendar from '@/components/Features/HomeComponents/HomeStatisticsComponents/YieldCurveComponents/YieldCurveCalendar/YieldCurveCalendar';
import { ChartPoint } from '@/components/Features/HomeComponents/HomeStatisticsComponents/YieldCurveComponents/YieldCurveChart/models';
import YieldCurveChart from '@/components/Features/HomeComponents/HomeStatisticsComponents/YieldCurveComponents/YieldCurveChart/YieldCurveChart';
import YieldCurveParams from '@/components/Features/YieldCurveComponents/YieldCurveParams/YieldCurveParams';
import YieldCurveTable from '@/components/Features/YieldCurveComponents/YieldCurveTable/YieldCurveTable';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';

import { YieldCurveProps } from './models';

import styles from './YieldCurve.module.scss';

const YieldCurve: React.FC<YieldCurveProps> = ({ data, pageTitle, titleHome }) => {
  const locale = useLocale();
  const { selectedDates, toggleDate } = useSelectedDates(data.yieldData);

  const combinedData: ChartPoint[] = useMemo(
    () => buildChartData(data.yieldData, selectedDates),
    [data, selectedDates],
  );

  // sinkron tarix
  const latestDate = useMemo(
    () => (selectedDates.length > 0 ? selectedDates[selectedDates.length - 1] : undefined),
    [selectedDates],
  );

  const selectedItem = data.yieldData.find((d) => d.date === latestDate);
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: pageTitle,
    },
  ];
  return (
    <div className={`${styles.yieldCurveContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.yieldCurveHead}>
        <h1 className={styles.title}>{pageTitle}</h1>
      </div>
      <div className={styles.yieldCurveChart}>
        <YieldCurveChart data={combinedData} selectedDates={selectedDates} />
      </div>
      <div className={styles.yieldParamsCalendar}>
        <div className={styles.yieldCalendar}>
          <YieldCurveCalendar
            data={data.yieldData}
            selectedDates={selectedDates}
            onDayClick={toggleDate}
            selectedLanguage={locale}
          />
        </div>
        {selectedItem?.params && latestDate && (
          <YieldCurveParams params={selectedItem?.params} date={latestDate} />
        )}
      </div>
      {selectedItem && <YieldCurveTable item={selectedItem} />}
      {data.files && data.files.length > 0 && (
        <div className={styles.yieldCurveFiles}>
          <div className={styles.files}>
            {data.files.map((file) => (
              <FileCard fileData={file} key={file.id} />
            ))}
          </div>
          <MobileFileCards data={data.files} />
        </div>
      )}
    </div>
  );
};

export default YieldCurve;
