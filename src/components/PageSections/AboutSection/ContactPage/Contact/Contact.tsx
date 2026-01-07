import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import ContactBox from '../ContactBox/ContactBox';
import MapFrame from '../MapFrame/MapFrame';
import NoteBlock from '../NoteBlock/NoteBlock';
import ReceptionTableBlock from '../ReceptionTableBlock/ReceptionTableBlock';
import RegionalOffices from '../RegionalOfficesWrapper/RegionalOffices/RegionalOffices';
import RegistrationTimeBlock from '../RegistrationTimeBlock/RegistrationTimeBlock';

import type { ContactInterface } from './models';

import styles from './Contact.module.scss';

const Contact = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL!;

  // fetch ilə API çağırışı
  const res = await fetch(`${baseUrl}/About/contact`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch contact data');
  }

  const data = (await res.json()) as ContactInterface;

  // Menyu dataları (SSR)
  const { headerLinksData } = await getHeaderData();

  const aboutModul = headerLinksData.find((item) => item.url === ROUTES.about);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: aboutModul?.url ? (
        <Link href={aboutModul.url}>{aboutModul.title}</Link>
      ) : (
        aboutModul?.title
      ),
      menu: aboutModul?.children
        ? {
            items: aboutModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['contact'], // API-dən gələn başlıq
    },
  ];
  const translate = await getTranslations(locale);
  return (
    <div className={`${styles.contactPageContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.contactPageHead}>
        <h1 className={styles.title}>{titleMap['contact']}</h1>
        <Print />
      </div>

      <div className={`${styles.contactPageMain} print-area`}>
        <div className={styles.mainInner}>
          <div className={styles.contactPageConnect}>
            <h2>{translate.cbar}</h2>
            <ContactBox
              phones={data.phones}
              address={data.addresses}
              mail={data.contact.contactMail}
            />
          </div>
          <MapFrame map={data.contact.map} />
        </div>

        <RegionalOffices offices={data.offices} />
        <NoteBlock note={data.contact.note} />
        <RegistrationTimeBlock registration={data.contact.registrationTime} />
        <ReceptionTableBlock
          reception={data.contact.receptionSchedule}
          fileSize={data.contact.fileSize}
        />
      </div>
    </div>
  );
};

export default Contact;
