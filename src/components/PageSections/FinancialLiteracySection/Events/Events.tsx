'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';

import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import type { FinancialEventItemInner, FinancialEventsProps } from './models';

import styles from './Events.module.scss';

const Events: React.FC<FinancialEventsProps> = ({ data, breadCrumb, pageTitle, titleHome }) => {
  const t = useTranslations();
  const columns: ColumnsType<FinancialEventItemInner> = [
    {
      title: t('date'),
      dataIndex: 'date',
      key: 'date',
      width: '15%',
    },
    {
      title: t('event'),
      dataIndex: 'title',
      key: 'title',
      width: '85%',
      render: (text: string, record: FinancialEventItemInner) =>
        record.url ? (
          <a href={record.url} dangerouslySetInnerHTML={{ __html: text }} />
        ) : (
          <p dangerouslySetInnerHTML={{ __html: text }} />
        ),
    },
  ];
  const financialLiteracyModul = breadCrumb.find((item) => item.url === ROUTES.financialLiteracy);

  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: financialLiteracyModul?.url ? (
        <Link href={financialLiteracyModul.url}>{financialLiteracyModul.title}</Link>
      ) : (
        financialLiteracyModul?.title
      ),
      menu: financialLiteracyModul?.children
        ? {
            items: financialLiteracyModul.children.map((child) => ({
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
    <div className={`${styles.financialEventsContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.financialEventsHead}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>

      {!!data.events?.length && (
        <div className={`${styles.accordionList} print-area`}>
          {data.events.map((acc) => (
            <Accordion key={acc.id} title={acc.title}>
              <Table
                columns={columns}
                dataSource={acc.eventList}
                pagination={false}
                bordered
                locale={{ emptyText: t('information_not_found') }}
                scroll={{ x: 'max-content' }}
                showHeader={false}
                rowKey="id"
              />
            </Accordion>
          ))}
        </div>
      )}
    </div>
  );
};

export default Events;
