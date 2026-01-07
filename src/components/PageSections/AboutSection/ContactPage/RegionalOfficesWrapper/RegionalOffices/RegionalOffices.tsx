import React from 'react';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import { RegionalOffice } from '../RegionalOfficeCard/models';
import RegionalOfficeCard from '../RegionalOfficeCard/RegionalOfficeCard';

import styles from './RegionalOffices.module.scss';

const RegionalOffices: React.FC<{ offices: RegionalOffice[] }> = async ({ offices }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.regionalOffices_section}>
      <h2 className={styles.regionalOffices_title}>{translate.regional_offices}</h2>
      <div className={styles.regionalOffices}>
        {offices.map((office) => (
          <RegionalOfficeCard key={office.id} office={office} />
        ))}
      </div>
    </div>
  );
};

export default RegionalOffices;
