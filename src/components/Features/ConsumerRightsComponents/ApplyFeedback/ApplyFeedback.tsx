import React from 'react';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import { ApplyFeedbackInterface } from './models';

import styles from './ApplyFeedback.module.scss';

const ApplyFeedback: React.FC<{ data: ApplyFeedbackInterface }> = async ({ data }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    data && (
      <div className={styles['applyFeedback-container']}>
        <h2 className={styles.sectionTitle}>{translate.feedback}</h2>
        <div className={styles.applyFeedback}>
          {data.description && (
            <div
              className={styles.accDetailTxt}
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          )}
          {data.links && data.links.length > 0 && (
            <div className={styles.links}>
              {data.links.map((linkItem) => (
                <a href={linkItem.url} key={linkItem.id}>
                  {linkItem.linkName}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  );
};

export default ApplyFeedback;
