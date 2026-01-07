import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import styles from './MonitoringSystem.module.scss';

const MonitoringSystem: React.FC<{ text: string }> = async ({ text }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.counterfeitMonitoringSystem}>
      <h2 className={styles.smallTitle}>{translate.counterfeit_money_monitoring_system}</h2>
      <div className={styles.description} dangerouslySetInnerHTML={{ __html: text }} />
      <Link href="https://expertise.e-cbar.az" className={styles.monitoringSystemLink}>
        {translate.monitoring_system} <img src="/icons/arrowRightBlue2.svg" alt="" />
      </Link>
    </div>
  );
};

export default MonitoringSystem;
