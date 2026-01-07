import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { specialBanknoteListData } from '@/assets/mockdata/nationalBankNotesData';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { CommemorativeBanknoteInterface } from './models';

import styles from './CommemorativeBanknote.module.scss';

const CommemorativeBanknote = async () => {
  const data: CommemorativeBanknoteInterface[] = specialBanknoteListData;
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  const { navbarLinksData } = await getHeaderData();
  const moneyModul = navbarLinksData.find((item) => item.url === ROUTES.currencyCirculation);
  const subMenu = moneyModul?.children?.find((item) => item.url === ROUTES.commemorativeCurrency);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: moneyModul?.url ? (
        <Link href={moneyModul.url}>{moneyModul.title}</Link>
      ) : (
        moneyModul?.title
      ),
      menu: moneyModul?.children
        ? {
            items: moneyModul.children.map((child) => ({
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
      title: titleMap['commemorativeCurrencyPaper'],
    },
  ];
  return (
    <div className={`${styles['commemorativeBanknote-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['commemorativeBanknote-head']}>
        <h1 className={styles['title']}>{titleMap['commemorativeCurrencyPaper']}</h1>
        <Print />
      </div>

      {data && data.length > 0 && (
        <div className={`${styles['commemorativeBanknote-list']} print-area`}>
          {data.map((banknote) => (
            <Link
              href={ROUTES.commemorativeCurrencyPaper.detail(
                banknote.slug[locale as keyof typeof banknote.slug],
              )}
              className={styles.commemorativeBanknote}
              key={banknote.id}
            >
              <div className={styles.banknoteImg}>
                <Image src={banknote.image} alt="" />
              </div>
              <h2 className={styles.banknoteTitle}>{banknote.title}</h2>
              <div className={styles.more}>
                {translate.details}
                <img src="/icons/arrowRightWhite.svg" alt="" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommemorativeBanknote;
