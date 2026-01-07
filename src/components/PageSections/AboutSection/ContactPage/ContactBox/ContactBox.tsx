import { getLocale } from 'next-intl/server';
import type React from 'react';

import { getTranslations } from '@/lib/getTranslations';

import type { ContactBoxProps } from './models';

import styles from './ContactBox.module.scss';

const ContactBox: React.FC<ContactBoxProps> = async ({ phones, address, mail }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={styles.contactBoxes}>
      <div className={styles.contactBox}>
        <div className={styles.box_head}>
          <div className={styles.icon}>
            <img src="/icons/phoneBlack.svg" alt="" />
          </div>
          <h3 className={styles.box_title}>{translate.contact_numbers}:</h3>
        </div>

        {!!phones?.length && (
          <div className={styles.phones}>
            {phones.map((phone) => {
              const num = (phone.contactNumber || '').replace(/\s+/g, '');
              return (
                <a href={`tel:${num}`} className={styles.phone} key={phone.id}>
                  <p>{phone.contactNumber}</p>
                  <span>{phone.title}</span>
                </a>
              );
            })}
          </div>
        )}
      </div>

      <div className={styles.contactBox}>
        <div className={styles.box_head}>
          <div className={styles.icon}>
            <img src="/icons/mailBlack.svg" alt="" />
          </div>
          <h3 className={styles.box_title}>{translate.email}:</h3>
        </div>
        <a href={`mailto:${mail}`} className={styles.cbarMail}>
          {mail}
        </a>
      </div>

      {!!address?.length &&
        address.map((addressItem) => (
          <div className={styles.contactBox} key={addressItem.id}>
            <div className={styles.box_head}>
              <div className={styles.icon}>
                <img src="/icons/buildingBlack.svg" alt="" />
              </div>
              <h3 className={styles.box_title}>{addressItem.title}</h3>
            </div>
            <p className={styles.address}>{addressItem.text}</p>
          </div>
        ))}
    </div>
  );
};

export default ContactBox;
