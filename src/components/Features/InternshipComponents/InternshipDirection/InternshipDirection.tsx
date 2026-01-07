'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { InternshipDirectionItemInterface } from './models';

import styles from './InternshipDirection.module.scss';

const InternshipDirection: React.FC<{
  data: InternshipDirectionItemInterface[];
}> = ({ data }) => {
  const [activeId, setActiveId] = useState<number | null>(null);

  const toggleActive = (id: number) => {
    setActiveId((prev) => (prev === id ? null : id));
  };
  const t = useTranslations();
  return (
    data &&
    data.length > 0 && (
      <div className={styles['internshipDirections']}>
        {data.map((directionItem) => (
          <div
            className={`${styles['internDirectionItem']} ${activeId === directionItem.id ? styles['active'] : ''}`}
            key={directionItem.id}
          >
            <div className={styles['item-main']}>
              <div className={styles['icon']}>
                <Image src={directionItem.icon} alt="" width={40} height={40} />
              </div>
              <div className={styles['item-content']}>
                <h3 className={styles['item-title']}>{directionItem.title}</h3>
                <div dangerouslySetInnerHTML={{ __html: directionItem.description }} />
              </div>
            </div>
            <button
              className={styles['more']}
              type="button"
              onClick={() => toggleActive(directionItem.id)}
            >
              {t('more')}
              <img src="/icons/arrowDownBlue.svg" alt="" />
            </button>
          </div>
        ))}
      </div>
    )
  );
};

export default InternshipDirection;
