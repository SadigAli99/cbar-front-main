import React from 'react';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import AZIRChar from '../AZIRChar/AZIRChar';
import AZIRInfoTable from '../AZIRInfoTable/AZIRInfoTable';
import AZIRTable from '../AZIRTable/AZIRTable';

import { AZIRInterface } from './models';

import styles from './AZIR.module.scss';

const AZIR: React.FC<AZIRInterface> = async ({ diagramData, azirTable, azirInfoTable }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.azirContainer}>
      <h2 className={styles.sectionTitle}>{translate.azir}</h2>
      <AZIRChar data={diagramData} />
      <AZIRTable data={azirTable} />
      <AZIRInfoTable data={azirInfoTable} />
    </div>
  );
};

export default AZIR;
