import React from 'react';

import DigitalPortalItem from '../DigitalPortalItem/DigitalPortalItem';

import { DigitalPortalsInterface } from './models';

import styles from './DigitalPortals.module.scss';

const DigitalPortals: React.FC<{ digitalPortalData: DigitalPortalsInterface }> = ({
  digitalPortalData,
}) => {
  return (
    <div className={`${styles['digitalPortals-container']} p-lr`}>
      <h2>{digitalPortalData.title}</h2>
      <div className={styles['sub-title']}>
        <p>{digitalPortalData.sub_title}</p>
      </div>
      <div className={styles['digitalPortals-boxes']}>
        {digitalPortalData.items.map((item, idx) => (
          <DigitalPortalItem data={item} key={item.id} index={idx} />
        ))}
      </div>
    </div>
  );
};

export default DigitalPortals;
