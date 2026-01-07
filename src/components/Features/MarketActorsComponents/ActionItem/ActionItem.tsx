'use client';

import React, { useState } from 'react';

import { ActionItemInterface } from './models';

import styles from './ActionItem.module.scss';

const ActionItem: React.FC<{ data: ActionItemInterface }> = ({ data }) => {
  const [active, setActive] = useState(false);

  return (
    <div className={`${styles.actionItem} ${active ? styles.activeItem : ''}`}>
      <button
        type="button"
        className={styles.actionItemHead}
        onClick={() => setActive((prev) => !prev)}
        aria-expanded={active}
      >
        <p className={styles.headItem}>{data.type}</p>
        <p className={styles.headItem}>{data.year}</p>
        <p className={styles.headItem}>{data.month}</p>
        <p className={styles.headItem}>{data.title}</p>
      </button>

      {active && (
        <div className={styles.actionItemDescription}>
          <p>{data.description}</p>
        </div>
      )}
    </div>
  );
};

export default ActionItem;
