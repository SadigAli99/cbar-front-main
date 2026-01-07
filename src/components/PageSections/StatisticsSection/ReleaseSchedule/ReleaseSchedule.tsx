'use client';
import React from 'react';
import Link from 'next/link';
import { Table } from 'antd';
import { ColumnsType } from 'antd/es/table';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import type { ReleaseScheduleProps, RowData } from './models';

import styles from './ReleaseSchedule.module.scss';

const columns: ColumnsType<RowData> = [
  {
    dataIndex: 'name',
    key: 'name',
    width: '60%',
    render: (text: string) => <div dangerouslySetInnerHTML={{ __html: text ?? '' }} />,
  },
  {
    dataIndex: 'period',
    key: 'period',
    width: '40%',
    render: (text: string) => <div dangerouslySetInnerHTML={{ __html: text ?? '' }} />,
  },
];

const ReleaseSchedule: React.FC<ReleaseScheduleProps> = ({
  data,
  breadCrumb,
  titleHome,
  pageTitle,
}) => {
  const statisticModul = breadCrumb.find((item) => item.url === ROUTES.statistics);

  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: statisticModul?.url ? (
        <Link href={statisticModul.url}>{statisticModul.title}</Link>
      ) : (
        statisticModul?.title
      ),
      menu: statisticModul?.children
        ? {
            items: statisticModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: pageTitle, // API-dən gələn başlıq
    },
  ];
  return (
    <div className={`${styles['releaseSchedule-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['releaseSchedule-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>
      <div className={`${styles['releaseSchedule-main']} print-area`}>
        {data.tableData && data.tableData.length > 0 && (
          <div className={styles['releaseSchedule-table']}>
            {data.tableData.map((tableItem) => (
              <div key={tableItem.id} className={styles['table-item']}>
                <h2 className={styles['table-head']}>{tableItem.title}</h2>

                {tableItem.rows && tableItem.rows.length > 0 && (
                  <Table<RowData>
                    columns={columns}
                    dataSource={tableItem.rows.map((row) => ({
                      key: row.id,
                      ...row,
                    }))}
                    pagination={false}
                    bordered
                    showHeader={false}
                    scroll={{ x: true }}
                  />
                )}

                {tableItem.subcategories &&
                  tableItem.subcategories.length > 0 &&
                  tableItem.subcategories?.map((sub) => (
                    <div key={sub.id} className={styles['tableSub']}>
                      {sub.title && <h3 className={styles['tableSubTitle']}>{sub.title}</h3>}
                      {sub.rows && sub.rows.length > 0 && (
                        <Table<RowData>
                          columns={columns}
                          dataSource={sub.rows.map((row) => ({
                            key: row.id,
                            ...row,
                          }))}
                          scroll={{ x: true }}
                          pagination={false}
                          bordered
                          showHeader={false}
                        />
                      )}

                      {sub.subcategories &&
                        sub.subcategories.length > 0 &&
                        sub.subcategories?.map((inner) => (
                          <div key={inner.id} className={styles['sub-tableSub']}>
                            {inner.title && (
                              <h4 className={styles['sub-tableSubTitle']}>{inner.title}</h4>
                            )}
                            {inner.rows && inner.rows.length > 0 && (
                              <Table<RowData>
                                columns={columns}
                                dataSource={inner.rows.map((row) => ({
                                  key: row.id,
                                  ...row,
                                }))}
                                pagination={false}
                                bordered
                                showHeader={false}
                                scroll={{ x: true }}
                              />
                            )}
                          </div>
                        ))}
                    </div>
                  ))}
              </div>
            ))}
          </div>
        )}
        <div className={styles['files']}>
          {data.files &&
            data.files.length > 0 &&
            data.files.map((fileItem) => <FileCard key={fileItem.id} fileData={fileItem} />)}
        </div>
      </div>
    </div>
  );
};

export default ReleaseSchedule;
