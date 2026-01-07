import React from 'react';
import Image from 'next/image';

import { Link } from '@/i18n/navigation';

import type { InnerLinkProps } from './models';

import styles from './InnerLink.module.scss';

const InnerLink: React.FC<InnerLinkProps> = ({ linkData, url }) => {
  return (
    <Link href={`/financial-literacy/${url}`} className={styles['innerlink']}>
      <div className={styles['innerlink-image']}>
        <Image src={linkData.image} alt="" width={600} height={320} />
      </div>
      <div className={styles['innerlink-body']}>
        <h2 className={styles['innerlink-title']}>{linkData.title}</h2>
      </div>
    </Link>
  );
};

export default InnerLink;
