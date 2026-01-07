import React from 'react';
import Image from 'next/image';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import { RegionalOffice } from './models';

import styles from './RegionalOfficeCard.module.scss';

const RegionalOfficeCard: React.FC<{ office: RegionalOffice }> = async ({ office }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.regionalOffice}>
      <div className={styles.officeImage}>
        <Image src={office.image} alt={`${office.title} şəkli`} width={360} height={276} />
      </div>

      <div className={styles.officeBody}>
        <h3 className={styles.officeTitle}>{office.title}</h3>

        <div className={styles.officeLeader}>
          <div className={styles.icon}>
            <img src="/icons/user.svg" alt="" />
          </div>
          <p>{office.leader}</p>
        </div>

        <div className={styles.officePhone}>
          <div className={styles.icon}>
            <img src="/icons/phoneBlack2.svg" alt="" />
          </div>
          <p>{office.phone}</p>
        </div>

        <div className={styles.officeLocation}>
          <div className={styles.icon}>
            <img src="/icons/location.svg" alt="" />
          </div>
          <p>{office.address}</p>
        </div>
      </div>

      <a href={office.statute} className={styles.officePdf} target="_blank" rel="noreferrer">
        <div className={styles.pdfIcon}>
          <img src="/icons/pdf.svg" alt="" />
        </div>
        <p>{translate.statute}</p>
        <div className={styles.icon}>
          <img src="/icons/directionBlue.svg" alt="" />
        </div>
      </a>
    </div>
  );
};

export default RegionalOfficeCard;
