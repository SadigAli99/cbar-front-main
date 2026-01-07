import React from 'react';
import Image from 'next/image';
import { getLocale } from 'next-intl/server';

import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';
import { getTranslations } from '@/lib/getTranslations';

import FaqItemAccordion from '../../FaqComponents/FaqItemAccordion/FaqItemAccordion';

import { PayWinInterface } from './models';

import styles from './PayWinWrapper.module.scss';

const PayWinWrapper: React.FC<{ data: PayWinInterface }> = async ({ data }) => {
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <div className={`${styles.payWinWrapper} print-area`}>
      <h2 className={styles.smalltitle}>{data.title}</h2>
      {data.image && (
        <div className={styles['payWinWrapper-img']}>
          <Image src={data.image} alt="" />
        </div>
      )}
      <div
        className={styles.payWinWrapperDescription}
        dangerouslySetInnerHTML={{ __html: data.description }}
      />
      {data.videos && data.videos.length > 0 && (
        <div className={styles.payWinWrapperVideo}>
          {data.videos.map((video) => (
            <div className={styles.videoItem} key={video.id}>
              <h3 className={styles.videoTitle}>{video.title}</h3>
              <iframe src={video.videoUrl} title={video.title || `video-${video.id}`}></iframe>
            </div>
          ))}
        </div>
      )}
      {data.files && data.files.length > 0 && (
        <div className={styles['payWin-files']}>
          <div className={styles['files']}>
            {data.files.map((file) => (
              <FileCard fileData={file} key={file.id} />
            ))}
          </div>
          <MobileFileCards data={data?.files} />
        </div>
      )}
      {data.faq && data.faq.length > 0 && (
        <div className={styles['payWin-faqs']}>
          <h2 className={styles.faqsTitle}>{translate.faq_title}</h2>
          <div className={styles.faqs}>
            {data.faq.map((faqItem) => (
              <FaqItemAccordion item={faqItem} key={faqItem.id} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PayWinWrapper;
