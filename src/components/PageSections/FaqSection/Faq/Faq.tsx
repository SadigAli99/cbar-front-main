'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import FaqItem from '@/components/Features/FaqComponents/FaqItem/FaqItem';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import MobileTabs from '@/components/ui/MobileTabs/MobileTabs';
import Print from '@/components/ui/Print/Print';

import type { FaqCategory, FaqProps } from './models';

import styles from './Faq.module.scss';

const Faq: React.FC<FaqProps> = ({ data, pageTitle, titleHome }) => {
  const t = useTranslations();
  const [activeCategoryId, setActiveCategoryId] = useState<number>(
    data.categories.length > 0 ? data.categories[0].id : 0,
  );

  const activeCategory: FaqCategory | undefined = data.categories.find(
    (cat) => cat.id === activeCategoryId,
  );

  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: pageTitle,
    },
  ];

  return (
    <div className={`${styles.faqContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.faqHead}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>

      {!!data.categories?.length && (
        <>
          <div className={styles.faqDesktopTabs}>
            {data.categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`${styles.tabItem} ${activeCategoryId === category.id ? styles.active : ''}`}
                onClick={() => setActiveCategoryId(category.id)}
              >
                {category.title}
              </button>
            ))}
          </div>

          <MobileTabs
            tabs={data.categories}
            activeId={activeCategoryId}
            onTabClick={(id: number) => setActiveCategoryId(id)}
          />
        </>
      )}

      <div className={`${styles.faqDetails} print-area`}>
        {activeCategory?.faqItems?.map((item, index) => (
          <FaqItem key={item.id} index={index + 1} faqItemData={item} />
        ))}
      </div>

      <div className={styles.faqVideoArea}>
        <h2 className={styles.faqVideoTitle}>{data.video.title}</h2>
        <div className={styles.faqVideo}>
          <iframe title="faq-video" src={data.video.videoUrl}></iframe>
        </div>
        <a
          href={data.video.playlistUrl}
          className={styles.goToPlayList}
          target="_blank"
          rel="noreferrer"
        >
          {t('jump_playlist')}
        </a>
      </div>
    </div>
  );
};

export default Faq;
