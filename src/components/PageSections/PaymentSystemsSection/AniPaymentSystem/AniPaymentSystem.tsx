import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { aniPaymentSystem } from '@/assets/mockdata/paymentSystemData';
import FaqItemAccordion from '@/components/Features/FaqComponents/FaqItemAccordion/FaqItemAccordion';
import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { AniPaymentSystemInterface } from './models';

import styles from './AniPaymentSystem.module.scss';

const AniPaymentSystem = async () => {
  const data: AniPaymentSystemInterface = aniPaymentSystem;
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  const { navbarLinksData } = await getHeaderData();
  const paymentSystemModul = navbarLinksData.find((item) => item.url === ROUTES.paymentSystem);
  const subMenu = paymentSystemModul?.children?.find(
    (item) => item.url === ROUTES.settlementSystem,
  );
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: paymentSystemModul?.url ? (
        <Link href={paymentSystemModul.url}>{paymentSystemModul.title}</Link>
      ) : (
        paymentSystemModul?.title
      ),
      menu: paymentSystemModul?.children
        ? {
            items: paymentSystemModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: subMenu?.url ? <Link href={subMenu.url}>{subMenu.title}</Link> : subMenu?.title,
      menu: subMenu?.children
        ? {
            items: subMenu.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['aniPaymentSystem'],
    },
  ];
  return (
    <div className={`${styles['aniPaymentSystem-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['aniPaymentSystem-head']}>
        <h1 className={styles.title}>{titleMap['aniPaymentSystem']}</h1>
        <Print />
      </div>
      <div className={`${styles['aniPaymentSystem-main']} print-area`}>
        <div
          className={styles['aniPaymentSystem-content']}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
        {data.moduls && data.moduls.length > 0 && (
          <div className={styles.moduls}>
            {data.moduls.map((moduleItem) => (
              <div className={styles.moduleBox} key={moduleItem.id}>
                <h2 className={styles.boxTitle}>{moduleItem.title}</h2>
                <div
                  className={styles.boxDescription}
                  dangerouslySetInnerHTML={{ __html: moduleItem.short_description }}
                />
                <Link
                  className={styles.moduleMore}
                  href={ROUTES.aniPaymentSystem.module(moduleItem.slug)}
                >
                  {translate.read_more} <img src="/icons/arrowRightWhite.svg" alt="icon" />
                </Link>
              </div>
            ))}
          </div>
        )}
        <div className={styles.accordions}>
          {data.integratedOrganizations && (
            <Accordion title={data.integratedOrganizations.title}>
              <div
                className={styles.decription}
                dangerouslySetInnerHTML={{ __html: data.integratedOrganizations.text }}
              />
            </Accordion>
          )}
          {data.faqSection && (
            <Accordion title={data.faqSection.title}>
              {data.faqSection.faq && data.faqSection.faq.length > 0 && (
                <div className={styles.faqAccordions}>
                  {data.faqSection.faq.map((faqItem) => (
                    <FaqItemAccordion item={faqItem} key={faqItem.id} />
                  ))}
                </div>
              )}
            </Accordion>
          )}
        </div>
      </div>
    </div>
  );
};

export default AniPaymentSystem;
