'use client';
import React, { useState } from 'react';

import { StatuteInterface } from './models';

import styles from './StatuteAccordion.module.scss';

const StatuteAccordion: React.FC<{ statutes: StatuteInterface[] }> = ({ statutes }) => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.statutesList}>
      {statutes.map((statute) => (
        <div className={styles.statuteItem} key={statute.id}>
          <button
            className={`${styles.statuteBtn} ${openId === statute.id ? styles.active : ''}`}
            type="button"
            onClick={() => toggleAccordion(statute.id)}
          >
            <span>{statute.title}</span>
            {openId === statute.id ? (
              <img src="/icons/minusBlue.svg" alt="" />
            ) : (
              <img src="/icons/plusBlack.svg" alt="" />
            )}
          </button>

          {openId === statute.id && (
            <div className={styles['statute-body']}>
              {statute.subTitle && <p>{statute.subTitle}</p>}
              <a
                href={statute.file}
                className={styles.statuteLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Əsasnamə
              </a>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default StatuteAccordion;
