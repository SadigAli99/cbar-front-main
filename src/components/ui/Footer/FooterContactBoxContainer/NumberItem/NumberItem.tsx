import React from 'react';

import { PhoneItem } from '@/components/PageSections/AboutSection/ContactPage/ContactBox/models';
import { Link } from '@/i18n/navigation';

import styles from './NumberItem.module.scss';

const NumberItem: React.FC<{ data: PhoneItem }> = ({ data }) => {
  return (
    <div className={styles['number-item']}>
      <Link href={`to: ${data.contactNumber}`} className={styles['phoneNumber']}>
        {data.contactNumber}
      </Link>
      <p>{data.title}</p>
    </div>
  );
};

export default NumberItem;
