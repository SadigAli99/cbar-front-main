import React from 'react';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import styles from './RegistrationTimeBlock.module.scss';

const RegistrationTimeBlock: React.FC<{ registration: string }> = async ({ registration }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.registrationTime}>
      <h2 className={styles.registrationTitle}>{translate.registration_time}: </h2>
      <p className={styles.registrationDescription}>{registration}</p>
    </div>
  );
};

export default RegistrationTimeBlock;
