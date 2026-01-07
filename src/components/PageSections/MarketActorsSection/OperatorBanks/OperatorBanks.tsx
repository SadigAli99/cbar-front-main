'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { OperatorBanksProps } from './models';

import styles from './OperatorBanks.module.scss';

type OperatorBankTab = 'about' | 'list';

const OperatorBanks: React.FC<OperatorBanksProps> = ({
  data,
  breadCrumb,
  titleHome,
  pageTitle,
}) => {
  const [tab, setTab] = useState<OperatorBankTab>('about');

  const t = useTranslations();

  const marketActorsModul = breadCrumb.find((item) => item.url === ROUTES.marketActorsBanks);
  const subMenu = marketActorsModul?.children?.find(
    (item) => item.url === ROUTES.marketActorsBanks,
  );
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: marketActorsModul?.url ? (
        <Link href={marketActorsModul.url}>{marketActorsModul.title}</Link>
      ) : (
        marketActorsModul?.title
      ),
      menu: marketActorsModul?.children
        ? {
            items: marketActorsModul.children.map((child) => ({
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
      title: <Link href={ROUTES.marketActorsBanks}>Banklar</Link>,
    },
    {
      title: pageTitle,
    },
  ];

  return (
    <div className={`${styles['operatorBanks-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['operatorBanks-head']}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>
      <div className={`${styles.operatorBanksMain} print-area`}>
        <div className={styles.tabs}>
          <button
            type="button"
            className={`${styles.tabBtn} ${tab === 'about' ? styles.active : ''}`}
            onClick={() => setTab('about')}
          >
            {t('about_operator_banks')}
          </button>

          <button
            type="button"
            className={`${styles.tabBtn} ${tab === 'list' ? styles.active : ''}`}
            onClick={() => setTab('list')}
          >
            {t('list_operating_banks')}
          </button>
        </div>

        <div className={styles.tabPanels}>
          {tab === 'about' && (
            <div className={styles.operatorBanksAbout}>
              <div dangerouslySetInnerHTML={{ __html: data.text }} />
            </div>
          )}

          {tab === 'list' && (
            <div className={styles.operatorBanksList}>
              <h2>{t('banks')}</h2>
              <ul>
                {data?.list?.map((b) => (
                  <li key={b.id} className={styles.listItem}>
                    <p>{b.title}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OperatorBanks;
