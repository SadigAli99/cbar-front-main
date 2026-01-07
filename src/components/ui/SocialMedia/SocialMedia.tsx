import React from 'react';
import Image from 'next/image';

import { SocialMediaItem } from './models';

import styles from './SocialMedia.module.scss';

const SocialMedia: React.FC<{ socialMediaData: SocialMediaItem[] }> = ({ socialMediaData }) => {
  return (
    <div className={styles['socialmedia']}>
      {socialMediaData.map((socialItem) => (
        <a
          key={socialItem.id}
          href={socialItem.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles['socialItem']}
        >
          <Image
            src={socialItem.icon}
            alt={socialItem.title ?? ''}
            unoptimized
            width={16}
            height={16}
          />
        </a>
      ))}
    </div>
  );
};

export default SocialMedia;
