import React from 'react';
import Link from 'next/link';

import SitemapItem from '@/components/Features/SitemapComponents/SitemapItem/SitemapItem';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import styles from './Sitemap.module.scss';

const Sitemap = async () => {
  const { headerLinksData, navbarLinksData, asideMenuData } = await getHeaderData();
  const allPagesLinks = [...headerLinksData, ...navbarLinksData, ...asideMenuData];
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
      url: '/',
    },
    {
      title: titleMap['siteMap'],
    },
  ];

  return (
    <div className={`${styles.sitemapContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.sitemapHead}>
        <h1 className={styles.title}>{titleMap['siteMap']}</h1>
        <Print />
      </div>
      {allPagesLinks && allPagesLinks.length > 0 && (
        <div className={`${styles['sitemap-main']} print-area`}>
          {allPagesLinks.map((link) => (
            <SitemapItem key={link.id} item={link} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Sitemap;
