import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { moneyMarketData } from '@/assets/mockdata/modeyMarketData';
import AZIR from '@/components/Features/MoneyMarketComponents/AZIR/AZIR';
import AZIRInterest from '@/components/Features/MoneyMarketComponents/AZIRInterest/AZIRInterest';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getTranslations } from '@/lib/getTranslations';

import { MoneyMarketInterface } from './models';

import styles from './MoneyMarket.module.scss';

const MoneyMarket = async () => {
  const data: MoneyMarketInterface = moneyMarketData;
  const titleMap = await buildTitleMap();
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: titleMap['moneyMarket'],
    },
  ];
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={`${styles.moneyMarketContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.moneyMarketHead}>
        <h1 className={styles.title}>{titleMap['moneyMarket']}</h1>
      </div>
      <AZIR
        diagramData={data.azirDiagram}
        azirTable={data.azirTable}
        azirInfoTable={data.azirInfo}
      />
      <AZIRInterest
        increaseAZIR={data.periodAccumulatedIncreasingAZIR}
        periodAZIR={data.periodAccumulatedAZIR}
      />
      <div className={styles.methodologicalExplanation}>
        <h2 className={styles.smallTitle}>{translate.methodological_explanation}</h2>
        <div
          className={styles.explanation}
          dangerouslySetInnerHTML={{ __html: data.methodologicalExplanation }}
        />
      </div>
    </div>
  );
};

export default MoneyMarket;
