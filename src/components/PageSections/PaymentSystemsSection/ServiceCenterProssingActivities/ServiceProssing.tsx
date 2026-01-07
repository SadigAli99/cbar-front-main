import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { serviceCenterProssingActivities } from '@/assets/mockdata/paymentSystemData';
import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { ServiceProssingInterface } from './models';

import styles from './ServiceProssing.module.scss';

const ServiceProssing = async () => {
  const data: ServiceProssingInterface = serviceCenterProssingActivities;
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  const { navbarLinksData } = await getHeaderData();
  const paymentSystemModul = navbarLinksData.find((item) => item.url === ROUTES.paymentSystem);
  const subMenu = paymentSystemModul?.children?.find(
    (item) => item.url === ROUTES.legalBasisPaymentSystem,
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
      title: titleMap['serviceCenterProssingActivities'],
    },
  ];
  return (
    <div className={`${styles['serviceProssing-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['serviceProssing-head']}>
        <h1 className={styles.title}>{titleMap['serviceCenterProssingActivities']}</h1>
        <Print />
      </div>
      <div className={`${styles['serviceProssing-main']} print-area`}>
        {data.serviceCenters && data.serviceCenters.length > 0 && (
          <div className={styles.serviceCenter}>
            <h2>{translate.list_service_centers}:</h2>
            <div className={styles.accordions}>
              {data.serviceCenters.map((service) => (
                <Accordion key={service.id} title={service.title}>
                  <div
                    className={styles.accDetailTxt}
                    dangerouslySetInnerHTML={{ __html: service.description }}
                  />
                </Accordion>
              ))}
            </div>
          </div>
        )}
        {data?.prossingActivities?.text && (
          <div className={styles.prossingActivities}>
            <h2>{translate.list_banks_processing}:</h2>
            <div
              className={styles.prossingTxt}
              dangerouslySetInnerHTML={{ __html: data.prossingActivities.text }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceProssing;
