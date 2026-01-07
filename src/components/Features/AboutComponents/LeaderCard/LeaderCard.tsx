import React from 'react';
import Image from 'next/image';

import { Link } from '@/i18n/navigation';

import type { LeaderCardProps } from './models';

import styles from './LeaderCard.module.scss';

const LeaderCard: React.FC<LeaderCardProps> = ({ data, basePath }) => {
  return (
    <Link href={`/about/${basePath}/${data.slug}`} className={styles.leaderCard}>
      <div className={styles.cardImg}>
        <Image src={data.image} alt={data.fullName} width={226} height={280} />
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.leaderFullName}>{data.fullName}</h3>
        <p className={styles.leaderPosition}>{data.position}</p>
      </div>
    </Link>
  );
};

export default LeaderCard;
