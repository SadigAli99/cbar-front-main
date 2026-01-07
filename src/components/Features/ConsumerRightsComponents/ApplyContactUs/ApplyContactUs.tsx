import React from 'react';
import { getLocale } from 'next-intl/server';

import Accordion from '@/components/ui/Accordion/Accordion';
import { getTranslations } from '@/lib/getTranslations';

import { ApplyContactInterface } from './models';

import styles from './ApplyContactUs.module.scss';

const ApplyContactUs: React.FC<{ data: ApplyContactInterface[] }> = async ({ data }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    data &&
    data.length > 0 && (
      <div className={styles['applyContact-container']}>
        <h2 className={styles.sectionTitle}>{translate.contact_us}</h2>
        <div className={styles.applyContact}>
          {data.map((contactItem) => (
            <Accordion key={contactItem.id} title={contactItem.title}>
              {contactItem.description && (
                <div
                  className={styles.accDetailTxt}
                  dangerouslySetInnerHTML={{ __html: contactItem.description }}
                />
              )}
              {contactItem.map && (
                <div className={styles.map}>
                  <iframe title="map" src={contactItem.map}></iframe>
                </div>
              )}
            </Accordion>
          ))}
        </div>
      </div>
    )
  );
};

export default ApplyContactUs;
