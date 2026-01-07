import React from 'react';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import { ProposalsInterface } from './models';

import styles from './Proposals.module.scss';

const Proposals: React.FC<{ data: ProposalsInterface }> = async ({ data }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    data && (
      <div className={styles['proposals-container']}>
        <h2 className={styles.sectionTitle}>{translate.suggestions}</h2>
        <div className={styles.proposals}>
          {data.description && (
            <div
              className={styles.accDetailTxt}
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          )}
        </div>
      </div>
    )
  );
};

export default Proposals;
