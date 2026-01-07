'use client';

import React from 'react';
import Image from 'next/image';

import { EventItemInterface } from '@/components/PageSections/InternationalCooperationSection/InternationalEvents/models';

import styles from './Event.module.scss';

const Event: React.FC<{ event: EventItemInterface }> = ({ event }) => {
  return (
    <div className={styles['event']}>
      <h2 className={styles['event-title']}>{event.title}</h2>
      <div className={styles.content} dangerouslySetInnerHTML={{ __html: event.content }} />
      {event.images && event.images.length > 0 && (
        <div className={styles['event-images']}>
          {event.images.map((eventImg) => (
            <div className={styles['event-image']} key={eventImg.id}>
              <Image src={eventImg.image} alt="" width={288} height={220} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Event;
