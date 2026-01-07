import React from 'react';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import Accordion from '@/components/ui/Accordion/Accordion';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import Print from '@/components/ui/Print/Print';
import { formatYoutubeEmbed } from '@/lib/formatYoutube';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';
import { ROUTES } from '@/lib/routes';

import { MonetaryReviews } from './models';

import styles from './MonetaryPolicyReview.module.scss';

const MonetaryPolicyReview = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // API-dən kontent (fetch ilə)
  const res = await fetch(`${baseUrl}/MonetaryPolicy/reviews`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  const data = (await res.json()) as MonetaryReviews;
  const translate = await getTranslations(locale);
  const videoUrl = formatYoutubeEmbed(data?.video);
  const { navbarLinksData } = await getHeaderData();

  const monetaryPolicyModul = navbarLinksData.find((item) => item.url === ROUTES.monetaryPolicy);
  const titleMap = await buildTitleMap();
  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleMap['home']}</Link>,
    },
    {
      title: monetaryPolicyModul?.url ? (
        <Link href={monetaryPolicyModul.url}>{monetaryPolicyModul.title}</Link>
      ) : (
        monetaryPolicyModul?.title
      ),
      menu: monetaryPolicyModul?.children
        ? {
            items: monetaryPolicyModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: titleMap['monetaryPolicyReview'],
    },
  ];
  return (
    <div className={`${styles['monetaryPolicyReview-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['monetaryPolicyReview-head']}>
        <h1 className={styles.title}>{titleMap['monetaryPolicyReview']}</h1>
        <Print />
      </div>

      {data.reviews && data.reviews.length > 0 && (
        <div className={`${styles['accordion-list']} print-area`}>
          {data.reviews.map((acc) => (
            <Accordion key={acc.id} title={acc.title}>
              {acc.reviews && acc?.reviews.length > 0 && (
                <>
                  <div className={styles.files}>
                    {acc.reviews.map((file) => (
                      <FileCard fileData={file} key={file.id} />
                    ))}
                  </div>
                  <MobileFileCards data={acc.reviews} />
                </>
              )}
            </Accordion>
          ))}
        </div>
      )}

      {data.video && (
        <>
          <h2 className={styles.smallTitle}>{translate.monetary_policy_review_video}</h2>
          <div className={styles.video}>
            <iframe src={videoUrl} title={translate.monetary_policy_review_video}></iframe>
          </div>
        </>
      )}
    </div>
  );
};

export default MonetaryPolicyReview;
