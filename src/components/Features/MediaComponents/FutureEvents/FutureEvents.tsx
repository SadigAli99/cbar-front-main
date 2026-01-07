'use client';
import React from 'react';
import { useTranslations } from 'use-intl';

import { FutureEventInterface } from './models';

import styles from './FutureEvents.module.scss';

const FutureEvents: React.FC<{ futureEventData: FutureEventInterface[] }> = ({
  futureEventData,
}) => {
  const t = useTranslations();
  return (
    <>
      <div className={styles.futureEvents}>
        <div className={styles['futureEvent-head']}>
          <h2 className={styles.headItem}>{t('date')}</h2>
          <h2 className={styles.headItem}>{t('location')}</h2>
          <h2 className={styles.headItem}>{t('event_format')}</h2>
          <h2 className={styles.headItem}>{t('event_name')}</h2>
        </div>
        {futureEventData && futureEventData.length > 0 && (
          <div className={styles.futureEventItems}>
            {futureEventData.map((futureEvent) => (
              <div className={styles.futureEventItem} key={futureEvent.id}>
                <p className={styles.eventInfo}>{futureEvent.date}</p>
                <p className={styles.eventInfo}>{futureEvent.location}</p>
                <p className={styles.eventInfo}>{futureEvent.eventFormat}</p>
                <p className={styles.eventInfo}>{futureEvent.name}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default FutureEvents;
