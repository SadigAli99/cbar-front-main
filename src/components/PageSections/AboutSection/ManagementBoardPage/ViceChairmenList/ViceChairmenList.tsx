import React from 'react';
import { getLocale } from 'next-intl/server';

import LeaderCard from '@/components/Features/AboutComponents/LeaderCard/LeaderCard';
import { LeaderCardInterface } from '@/components/Features/AboutComponents/LeaderCard/models';
import { getTranslations } from '@/lib/getTranslations';

import styles from './ViceChairmenList.module.scss';

const ViceChairmenList: React.FC<{ chairmanVices: LeaderCardInterface[] }> = async ({
  chairmanVices,
}) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.managementBoardViceChairman}>
      <div className={styles.managementBoardHead}>
        <h2>{translate.vice_chairmen}</h2>
        <div className={styles.line}></div>
      </div>
      <div className={styles.viceChairmens}>
        {chairmanVices.map((vice) => (
          <LeaderCard key={vice.id} data={vice} basePath="management-board" />
        ))}
      </div>
    </div>
  );
};

export default ViceChairmenList;
