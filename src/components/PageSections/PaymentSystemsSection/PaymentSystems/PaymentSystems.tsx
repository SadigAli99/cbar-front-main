import React from 'react';
import Link from 'next/link';

import { paymentSystem } from '@/assets/mockdata/paymentSystemData';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';

import { PaymentSystemsInterface } from './models';

import styles from './PaymentSystems.module.scss';

const PaymentSystems = async () => {
  const data: PaymentSystemsInterface = paymentSystem;
  const titleMap = await buildTitleMap();
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: titleMap['paymentSystem'],
    },
  ];
  return (
    <div className={`${styles['paymentSystems-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['paymentSystems-head']}>
        <h1 className={styles.title}>{titleMap['paymentSystem']}</h1>
        <Print />
      </div>
      <div
        className={`${styles['paymentSystems-content']} print-area`}
        dangerouslySetInnerHTML={{ __html: data.text }}
      />
    </div>
  );
};

export default PaymentSystems;
