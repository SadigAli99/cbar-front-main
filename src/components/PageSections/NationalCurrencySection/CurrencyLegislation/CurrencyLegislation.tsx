import React from 'react';
import Link from 'next/link';

import { banknoteLegacyFrameworkData } from '@/assets/mockdata/nationalBankNotesData';
import { CurrencyLegislationInterface } from '@/components/PageSections/NationalCurrencySection/CurrencyLegislation/models';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import styles from './CurrencyLegislation.module.scss';

const CurrencyLegislation = async () => {
  const data: CurrencyLegislationInterface[] = banknoteLegacyFrameworkData;
  const { navbarLinksData } = await getHeaderData();
  const moneyModul = navbarLinksData.find((item) => item.url === ROUTES.currencyCirculation);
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
      title: titleMap['currencyLegislation'],
    },
  ];
  return (
    <div className={`${styles['currencyLegislation-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['currencyLegislation-head']}>
        <h1 className={styles['title']}>{titleMap['currencyLegislation']}</h1>
        <Print />
      </div>
      {data && data.length > 0 && (
        <div className={`${styles.currencyLegislation} print-area`}>
          {data.map((item) => (
            <div className={styles['currencyLegislation-item']} key={item.id}>
              <h2 className={styles.itemTitle}>{item.title}</h2>
              <div className={styles['files']}>
                {item.files.map((fileItem) => (
                  <FileCard key={fileItem.id} fileData={fileItem} />
                ))}
              </div>
              <div className={styles['mobile-filecard-slide']}>
                <MobileFileCards data={item.files} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CurrencyLegislation;
