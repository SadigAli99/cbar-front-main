'use client';
import React from 'react';
import Image from 'next/image';

import { VideoItemInterface } from '../../HomeComponents/HomeMediaComponents/HomeVideosComponents/HomeVideoCard/models';

import '@fancyapps/ui/dist/fancybox/fancybox.css';
import styles from './MediaVideoCard.module.scss';

const MediaVideoCard: React.FC<{ data: VideoItemInterface }> = ({ data }) => {
  return (
    data && (
      <div className={styles['video-item']}>
        <a
          href={data.url}
          data-fancybox={`video-group-${data.id}`}
          data-caption={data.title}
          className={styles['video-cover-link']}
        >
          {data.image && (
            <Image src={data.image} alt={data.title} unoptimized width={392} height={250} />
          )}
          <div className={styles['content']}>
            <img src="/icons/playWhiteIcon.svg" alt="" className={styles.playIcon} />
            <h3>{data.title}</h3>
            <p>{data.date}</p>
          </div>
        </a>
      </div>
    )
  );
};

export default MediaVideoCard;
