import React from 'react';
import Link from 'next/link';

import styles from './HotlineLink.module.scss';

const HotlineLink: React.FC = () => (
  <Link href="tel:966" className={styles['hotline']}>
    <img src="/icons/phone-blue.svg" alt="" />
    966
  </Link>
);

export default HotlineLink;
