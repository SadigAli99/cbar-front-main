'use client';
import React from 'react';

import { ProgramDetailsInterface } from './models';

import styles from './ProgramDetails.module.scss';

const ProgramDetails: React.FC<{ data: ProgramDetailsInterface }> = ({ data }) => {
  return (
    <div className={styles['internProgramInfo']}>
      <div dangerouslySetInnerHTML={{ __html: data.text }} />
    </div>
  );
};

export default ProgramDetails;
