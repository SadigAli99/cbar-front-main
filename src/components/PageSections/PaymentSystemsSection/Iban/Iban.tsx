import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { iban } from '@/assets/mockdata/paymentSystemData';
import FaqItemAccordion from '@/components/Features/FaqComponents/FaqItemAccordion/FaqItemAccordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { IbanInterface } from './models';

import styles from './Iban.module.scss';

const Iban = async () => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  const data: IbanInterface = iban;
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
      title: titleMap['iban'],
    },
  ];
  return (
    <div className={`${styles['iban-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['iban-head']}>
        <h1 className={styles.title}>{titleMap['iban']}</h1>
        <Print />
      </div>
      <div className={`${styles['iban-main']} print-area`}>
        <div className={styles['iban-content']} dangerouslySetInnerHTML={{ __html: data.text }} />
        {data.files && data.files.length > 0 && (
          <div className={styles['iban-files']}>
            <div className={styles['files']}>
              {data.files.map((file) => (
                <FileCard fileData={file} key={file.id} />
              ))}
            </div>
            <MobileFileCards data={data?.files} />
          </div>
        )}
        {data.faq && data.faq.length > 0 && (
          <div className={styles['iban-faqs']}>
            <h2>{translate.iban_faq}</h2>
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

export default Iban;
