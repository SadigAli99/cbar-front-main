'use client';
import React from 'react';

import InterviewItem from '../InterviewItem/InterviewItem';
import { InterviewInterface } from '../InterviewItem/models';

import styles from './InterviewSection.module.scss';

const InterviewSection: React.FC<{ data: InterviewInterface[] }> = ({ data }) => {
  return (
    <div className={styles['interviewSection']}>
      {data.map((interview) => (
        <InterviewItem data={interview} key={interview.id} />
      ))}
    </div>
  );
};

export default InterviewSection;
