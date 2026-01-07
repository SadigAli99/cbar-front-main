import React from 'react';
import { getLocale } from 'next-intl/server';

import { PhoneItem } from '@/components/PageSections/AboutSection/ContactPage/ContactBox/models';
import SocialMediaWrapper from '@/components/ui/SocialMedia/SocialMediaWrapper';
import { getTranslations } from '@/lib/getTranslations';

import Logo from '../../../Logo/Logo';
import { LogoInterface } from '../../../Logo/models';
import NumberItem from '../NumberItem/NumberItem';

import { AddressItem } from './models';

import styles from './ContactBox.module.scss';

const ContactBox = async () => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  const baseUrl = process.env.API_BASE_URL!;

  // 🔹 Eyni anda fetch eləmək üçün Promise.all istifadə edirik
  const [logoRes, phoneRes, addressRes] = await Promise.all([
    fetch(`${baseUrl}/logo`, {
      headers: { 'Accept-Language': locale },
      cache: 'no-store',
    }),
    fetch(`${baseUrl}/phones`, {
      headers: { 'Accept-Language': locale },
      cache: 'no-store',
    }),
    fetch(`${baseUrl}/footer-address`, {
      headers: { 'Accept-Language': locale },
      cache: 'no-store',
    }),
  ]);

  if (!logoRes.ok || !phoneRes.ok || !addressRes.ok) {
    throw new Error('Failed to fetch contact data');
  }

  const [logoData, phones, address] = (await Promise.all([
    logoRes.json(),
    phoneRes.json(),
    addressRes.json(),
  ])) as [LogoInterface, PhoneItem[], AddressItem];

  return (
    <div className={styles['footer-contact-box']}>
      {logoData && <Logo logo={logoData.footerLogo} />}

      <div className={styles['phone-numbers']}>
        <h2>{translate.contact}</h2>
        <div className={styles['numbers']}>
          {phones.map((numberItem) => (
            <NumberItem data={numberItem} key={numberItem.id} />
          ))}
        </div>
      </div>

      <a href={address?.map} target="_blank" className={styles['footer-address']} rel="noreferrer">
        <h2>{translate.address}</h2>
        <p>{address.text}</p>
      </a>

      <SocialMediaWrapper />
    </div>
  );
};

export default ContactBox;
