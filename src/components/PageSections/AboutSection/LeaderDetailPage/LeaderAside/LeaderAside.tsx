'use client';
import React from 'react';
import Image from 'next/image';
import { Link as ScrollLink } from 'react-scroll';

import type { LeaderAsideProps } from './models';

import styles from './LeaderAside.module.scss';

const LeaderAside: React.FC<LeaderAsideProps> = ({ image, fullName, details }) => {
  return (
    <div className={styles.leaderDetailAside}>
      <div className={styles.leaderImage}>
        <Image src={image} alt={fullName} width={288} height={370} />
      </div>
      {details && details.length > 0 && (
        <div className={styles.asideScrollLinks}>
          {details.map((detail, idx) => (
            <ScrollLink
              key={idx}
              to={`section-${idx}`}
              smooth={true}
              duration={500}
              className={styles.scrolLink}
            >
              {detail.title}
            </ScrollLink>
          ))}
        </div>
      )}
    </div>
  );
};

export default LeaderAside;
