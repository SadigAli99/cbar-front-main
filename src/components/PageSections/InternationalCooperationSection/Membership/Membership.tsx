'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Select, Table } from 'antd';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { MembershipInterface, MembershipProps } from './models';

import styles from './Membership.module.scss';

const Membership: React.FC<MembershipProps> = ({
  initialData,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  const [data, setData] = useState<MembershipInterface>(initialData);
  const [selectedYear, setSelectedYear] = useState<number | undefined>(undefined);
  const router = useRouter();
  const locale = useLocale();
  useEffect(() => {
    void (async () => {
      if (!selectedYear) {
        // ✅ Heç bir il seçilməyibsə — bütün datanı geri gətir
        const res = await fetch(`/api/proxy/InternationalCooperation/membership`, {
          headers: { 'Accept-Language': locale },
        });
        if (res.ok) {
          const json = (await res.json()) as MembershipInterface;
          setData(json);
        }
        return;
      }

      // ✅ İl seçilmişdirsə → filter tətbiq et
      const query = `year=${selectedYear}`;
      router.push(`?${query}`, { scroll: false });

      const res = await fetch(`/api/proxy/InternationalCooperation/membership?${query}`, {
        headers: { 'Accept-Language': locale },
      });

      if (res.ok) {
        const json = (await res.json()) as MembershipInterface;
        setData(json);
      }
    })();
  }, [selectedYear, locale, router]);

  const t = useTranslations();

  const columns = [
    { title: t('organization'), dataIndex: 'title', key: 'title', width: '70%' },
    { title: t('date_membership'), dataIndex: 'date', key: 'date', width: '30%' },
  ];

  const internationalCooperationModul = breadCrumb.find(
    (item) => item.url === ROUTES.internationalCooperation,
  );

  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: internationalCooperationModul?.url ? (
        <Link href={internationalCooperationModul.url}>{internationalCooperationModul.title}</Link>
      ) : (
        internationalCooperationModul?.title
      ),
      menu: internationalCooperationModul?.children
        ? {
            items: internationalCooperationModul.children.map((child) => ({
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
    <div className={`${styles.membershipContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.membershipHead}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>

      <Select
        allowClear
        placeholder={t('select_year')}
        value={selectedYear}
        onChange={(value) => setSelectedYear(value)}
        options={(data?.years ?? []).map((year: number) => ({
          value: year,
          label: year.toString(),
        }))}
        className="no-print"
      />
      <div className={`${styles.membershipTable} print-area`}>
        <Table
          columns={columns}
          dataSource={data?.organizations?.map((bank) => ({
            ...bank,
            key: bank.id,
          }))}
          pagination={false}
          bordered
          locale={{ emptyText: t('information_not_found') }}
          scroll={{ x: 'max-content' }}
        />
      </div>
    </div>
  );
};

export default Membership;
