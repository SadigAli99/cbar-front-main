import React from 'react';
import Image from 'next/image';

import { MissionItemInterface } from './models';

import styles from './MissionValueItem.module.scss';

const MissionValueItem: React.FC<{ data: MissionItemInterface }> = ({ data }) => {
  return (
    <div className={styles.missionBox}>
      <div className={styles.icon}>
        <Image src={data.icon} alt="" unoptimized width={22} height={22} />
      </div>
      <h2 className={styles.boxTitle}>{data.title}</h2>
      <div className={styles.desc}>
        <div dangerouslySetInnerHTML={{ __html: data.description }} />
      </div>
    </div>
  );
};

export default MissionValueItem;
