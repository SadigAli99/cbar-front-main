'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import BarChartItem from '@/components/Features/DigitalPaymentsInfoGraphicComponents/BarChart/BarChartItem';
import LineChart from '@/components/Features/DigitalPaymentsInfoGraphicComponents/LineChart/LineChart';
import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import { ROUTES } from '@/lib/routes';

import { PaymentInfoGraphicProps } from './models';

import styles from './DigitalPaymentsInfoGraphicWrapper.module.scss';

const DigitalPaymentsInfoGraphic: React.FC<PaymentInfoGraphicProps> = ({
  data,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  type Mode = 'monthly' | 'semiAnnual';

  const [mode, setMode] = useState<Mode>('monthly');
  const modeData = data[mode];
  const t = useTranslations();
  const toggle = () => {
    setMode((prev) => (prev === 'monthly' ? 'semiAnnual' : 'monthly'));
  };

  const paymentSystemModul = breadCrumb.find((item) => item.url === ROUTES.paymentSystem);
  const subMenu = paymentSystemModul?.children?.find(
    (item) => item.url === ROUTES.digitalPaymentsInfographic,
  );
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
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
      title: pageTitle,
    },
  ];

  return (
    <div className={`${styles['digitalPaymentsInfoGraphic-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['digitalPaymentsInfoGraphic-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <div className={`${styles.toggleMode} ${mode === 'monthly' ? '' : styles.changed}`}>
          <p className={styles.txtModeMonthly}>{t('monthly')}</p>
          <button className={styles.changeMode} onClick={toggle} type="button">
            <span className={styles.circle}></span>
          </button>
          <p className={styles.txtModeSemiAnnual}>{t('semi_annual')}</p>
        </div>
      </div>

      {modeData && modeData.length > 0 && (
        <div className={styles['accordion-list']}>
          {modeData.map((acc) => (
            <Accordion key={acc.id} title={acc.title}>
              <div className={styles['graphics-list']}>
                {acc.graphics.map((graphicItem) => {
                  const isValueChart = graphicItem.data.some((d) => d.value !== undefined);
                  const isStackedChart = graphicItem.data.some((d) => d.values !== undefined);

                  if (isStackedChart) {
                    return <BarChartItem key={graphicItem.id} chartData={graphicItem} />;
                  }
                  if (isValueChart) {
                    return <LineChart key={graphicItem.id} chartData={graphicItem} />;
                  }
                  return null; // Fallback
                })}
              </div>
            </Accordion>
          ))}
        </div>
      )}
    </div>
  );
};

export default DigitalPaymentsInfoGraphic;
