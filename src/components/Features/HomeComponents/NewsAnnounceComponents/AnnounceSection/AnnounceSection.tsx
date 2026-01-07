'use client';

import React from 'react';

import AnnounceItem from '../AnnounceItem/AnnounceItem';
import { AnnounceInterface } from '../AnnounceItem/models';

import styles from './AnnounceSection.module.scss';

const AnnounceSection: React.FC<{ data: AnnounceInterface[] }> = ({ data }) => {
  return (
    <div className={styles['announceSection']}>
      {data.map((announce) => (
        <AnnounceItem data={announce} key={announce.id} />
      ))}
    </div>
  );
};

export default AnnounceSection;
