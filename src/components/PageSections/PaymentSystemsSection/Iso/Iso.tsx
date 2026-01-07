import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { ISO20022 } from '@/assets/mockdata/paymentSystemData';
import FaqItemAccordion from '@/components/Features/FaqComponents/FaqItemAccordion/FaqItemAccordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { IsoInterface } from './models';

import styles from './Iso.module.scss';

const Iso = async () => {
  const data: IsoInterface = ISO20022;
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  const { navbarLinksData } = await getHeaderData();
  const paymentSystemModul = navbarLinksData.find((item) => item.url === ROUTES.paymentSystem);
  const subMenu = paymentSystemModul?.children?.find((item) => item.url === ROUTES.iso20022);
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
      title: titleMap['iso20022'],
    },
  ];
  return (
    <div className={`${styles['iso-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['iso-head']}>
        <h1 className={styles.title}>{titleMap['iso20022']}</h1>
        <Print />
      </div>
      <div className={`${styles['iso-main']} print-area`}>
        <div className={styles['iso-content']} dangerouslySetInnerHTML={{ __html: data.text }} />
        {data.files && data.files.length > 0 && (
          <div className={styles['iso-files']}>
            <div className={styles['files']}>
              {data.files.map((file) => (
                <FileCard fileData={file} key={file.id} />
              ))}
            </div>
            <MobileFileCards data={data?.files} />
          </div>
        )}
        {data.faq && data.faq.length > 0 && (
          <div className={styles['iso-faqs']}>
            <h2>{translate.faq_title}</h2>
            <div className={styles.faqs}>
              {data.faq.map((faqItem) => (
                <FaqItemAccordion item={faqItem} key={faqItem.id} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Iso;
