import React from 'react';
import Image from 'next/image';
import { getLocale } from 'next-intl/server';

import Accordion from '@/components/ui/Accordion/Accordion';
import { getTranslations } from '@/lib/getTranslations';

import { TerritorialOfficeInterface } from './models';

import styles from './TerritorialOffices.module.scss';

const TerritorialOffices: React.FC<{ data: TerritorialOfficeInterface[] }> = async ({ data }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    data &&
    data.length > 0 && (
      <div className={styles['territorialOffices-container']}>
        <h2 className={styles.sectionTitle}>{translate.contacting_territorial_offices}</h2>
        <div className={styles.territorialOffices}>
          {data.map((office) => (
            <Accordion key={office.id} title={office.title}>
              {office.regionBox && (
                <div className={styles.regionBox}>
                  <div className={styles.boxImg}>
                    <Image src={office.regionBox.regionImg} alt={office.regionBox.title} />
                  </div>
                  <div className={styles.boxBody}>
                    <h3 className={styles.boxTitle}>{office.regionBox.title}</h3>
                    <div className={styles.contactInfo}>
                      <div className={styles.infoItem}>
                        <img src="/icons/user.svg" alt="" />
                        <p>{office.regionBox.director}</p>
                      </div>
                      <div className={styles.infoItem}>
                        <img src="/icons/phoneBlack2.svg" alt="" />
                        <p>{office.regionBox.phone}</p>
                      </div>
                      <div className={styles.infoItem}>
                        <img src="/icons/location.svg" alt="" />
                        <p>{office.regionBox.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {office.description && (
                <div
                  className={styles.accDetailTxt}
                  dangerouslySetInnerHTML={{ __html: office.description }}
                />
              )}
              {office.statistics && office.statistics.length > 0 && (
                <div className={styles.applyStatistics}>
                  <h2 className={styles.smallTitle}>{translate.statistics_citizen_applications}</h2>
                  <div className={styles.statistics}>
                    {office.statistics.map((statistic) => (
                      <Accordion key={statistic.id} title={statistic.title}>
                        {statistic.description && (
                          <div
                            className={styles.accDetailTxt}
                            dangerouslySetInnerHTML={{ __html: statistic.description }}
                          />
                        )}
                      </Accordion>
                    ))}
                  </div>
                </div>
              )}
            </Accordion>
          ))}
        </div>
      </div>
    )
  );
};

export default TerritorialOffices;
