import React from 'react';
import { getLocale } from 'next-intl/server';

import Accordion from '@/components/ui/Accordion/Accordion';
import { getTranslations } from '@/lib/getTranslations';

import DesktopTab from '../DesktopTab/DesktopTab';
import MobileTab from '../MobileTab/MobileTab';

import { ReceptionCitizensInterface } from './models';

import styles from './ReceptionCitizens.module.scss';

const ReceptionCitizens: React.FC<{ data: ReceptionCitizensInterface[] }> = async ({ data }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    data &&
    data.length > 0 && (
      <div className={styles['receptionCitizens-container']}>
        <h2 className={styles.sectionTitle}>{translate.reception_citizens}</h2>
        <div className={styles.receptionCitizens}>
          {data.map((reception) => (
            <Accordion key={reception.id} title={reception.title}>
              {reception.tabs && reception.tabs.length > 0 && (
                <>
                  <DesktopTab data={reception.tabs} />
                  <MobileTab data={reception.tabs} />
                </>
              )}
              {reception.description && (
                <div
                  className={styles.accDetailTxt}
                  dangerouslySetInnerHTML={{ __html: reception.description }}
                />
              )}
              {reception.links && reception.links.length > 0 && (
                <div className={styles.links}>
                  {reception.links.map((linkItem) => (
                    <a href={linkItem.url} key={linkItem.id}>
                      {linkItem.linkName}
                    </a>
                  ))}
                </div>
              )}
              {reception.videos && reception.videos.length > 0 && (
                <div className={styles.videos}>
                  {reception.videos.map((videoItem) => (
                    <div className={styles.videoBox} key={videoItem.id}>
                      <div className={styles.videoItem}>
                        <iframe src={videoItem.url} title={`video-${videoItem.id}`}></iframe>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Accordion>
          ))}
        </div>
      </div>
    )
  );
};

export default ReceptionCitizens;
