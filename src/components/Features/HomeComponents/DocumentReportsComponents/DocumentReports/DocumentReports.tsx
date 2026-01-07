import React from 'react';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import DocumentReportsItem from '../DocumentReportsItem/DocumentReportsItem';
import { ReportsItemInterface } from '../DocumentReportsItem/models';

import styles from './DocumentReports.module.scss';

const DocumentReports: React.FC<{ documentReports: ReportsItemInterface[] }> = async ({
  documentReports,
}) => {
  const locale = await getLocale();
  const translations = await getTranslations(locale);
  return (
    <div className={`${styles['documentReports-container']} p-lr`}>
      <h2>{translations.macroeconomic_documents_reports}</h2>
      <div className={styles['documentReports-boxes']}>
        {documentReports.map((item) => (
          <DocumentReportsItem data={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

export default DocumentReports;
