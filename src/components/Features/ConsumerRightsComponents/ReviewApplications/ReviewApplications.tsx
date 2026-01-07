import React from 'react';

import Accordion from '@/components/ui/Accordion/Accordion';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';

import { ReviewApplicationInterface } from './models';

import styles from './ReviewApplications.module.scss';

const ReviewApplications: React.FC<{ data: ReviewApplicationInterface[] }> = ({ data }) => {
  return (
    data &&
    data.length > 0 && (
      <div className={styles.reviewApplications}>
        {data.map((application) => (
          <Accordion key={application.id} title={application.title}>
            {application.files && application.files.length > 0 && (
              <>
                <div className={styles['files']}>
                  {application.files.map((file) => (
                    <FileCard fileData={file} key={file.id} />
                  ))}
                </div>
                <MobileFileCards data={application.files} />
              </>
            )}
            {application.description && (
              <div
                className={styles.accDetailTxt}
                dangerouslySetInnerHTML={{ __html: application.description }}
              />
            )}
            {application.links && application.links.length > 0 && (
              <div className={styles.links}>
                {application.links.map((linkItem) => (
                  <a href={linkItem.url} key={linkItem.id}>
                    {linkItem.linkName}
                  </a>
                ))}
              </div>
            )}
            {application.videos && application.videos.length > 0 && (
              <div className={styles.videos}>
                {application.videos.map((videoItem) => (
                  <div className={styles.videoBox} key={videoItem.id}>
                    <h3 className={styles.videoTitle}>{videoItem.title}</h3>
                    <div className={styles.videoItem}>
                      <iframe src={videoItem.url} title={`video-${videoItem.id}`}></iframe>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Accordion>
        ))}
      </div>
    )
  );
};

export default ReviewApplications;
