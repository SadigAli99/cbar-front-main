import React from 'react';
import Link from 'next/link';

import { applyCB } from '@/assets/mockdata/consumerRightsData';
import ApplyContactUs from '@/components/Features/ConsumerRightsComponents/ApplyContactUs/ApplyContactUs';
import ApplyFeedback from '@/components/Features/ConsumerRightsComponents/ApplyFeedback/ApplyFeedback';
import Proposals from '@/components/Features/ConsumerRightsComponents/Proposals/Proposals';
import ReceptionCitizens from '@/components/Features/ConsumerRightsComponents/ReceptionCitizens/ReceptionCitizens';
import ReviewApplications from '@/components/Features/ConsumerRightsComponents/ReviewApplications/ReviewApplications';
import TerritorialOffices from '@/components/Features/ConsumerRightsComponents/TerritorialOffices/TerritorialOffices';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { ROUTES } from '@/lib/routes';

import { ApplyCBInterface } from './models';

import styles from './ApplyCentralBank.module.scss';

const ApplyCentralBank = async () => {
  const data: ApplyCBInterface = applyCB;

  // Menyu dataları (SSR)
  const { asideMenuData } = await getHeaderData();

  const consumerRightsModul = asideMenuData.find((item) => item.url === ROUTES.consumerRights);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: consumerRightsModul?.url ? (
        <Link href={consumerRightsModul.url}>{consumerRightsModul.title}</Link>
      ) : (
        consumerRightsModul?.title
      ),
      menu: consumerRightsModul?.children
        ? {
            items: consumerRightsModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['applyCentralBank'],
    },
  ];
  return (
    <div className={`${styles['aplyCB-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['aplyCB-head']}>
        <h1 className={styles.title}>{titleMap['applyCentralBank']}</h1>
        <Print />
      </div>
      <div className={`${styles['aplyCB-main']} print-area`}>
        <ReviewApplications data={data.reviewApplications} />
        <ReceptionCitizens data={data.receptionCitizens} />
        <ApplyContactUs data={data.contactUs} />
        <ApplyFeedback data={data.feedback} />
        <Proposals data={data.proposals} />
        <TerritorialOffices data={data.territorialOffices} />
      </div>
    </div>
  );
};

export default ApplyCentralBank;
