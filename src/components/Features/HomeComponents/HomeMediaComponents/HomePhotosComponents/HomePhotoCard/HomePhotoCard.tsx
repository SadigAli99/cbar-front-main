'use client';

import React from 'react';
import Image, { StaticImageData } from 'next/image';

import { PhotoItemInterface } from './models';

import '@fancyapps/ui/dist/fancybox/fancybox.css';
import styles from './HomePhotoCard.module.scss';

const HomePhotoCard: React.FC<{ data: PhotoItemInterface }> = ({ data }) => {
  const getImageSrc = (img: string | StaticImageData) => {
    return typeof img === 'string' ? img : img.src;
  };

  return (
    <div className={styles['home-photo-card']}>
      {data.image && data.imageAlt && data.imageTitle && (
        <a
          href={getImageSrc(data.image)}
          data-fancybox={`photo-group-${data.id}`}
          data-caption={data.title}
          title={data.imageTitle}
          className={styles['card-cover-link']}
        >
          <Image
            src={getImageSrc(data.image)}
            alt={data.imageAlt || data.title}
            title={data.imageTitle || data.title}
            width={392}
            height={170}
            unoptimized
          />
          <div className={styles['content']}>
            <h3>{data.title}</h3>
            <p>{data.date}</p>
          </div>
        </a>
      )}
      n
      {data.images?.map((img) => {
        const href = getImageSrc(img.image);
        if (!href) return null;
        return (
          <a
            key={img.id}
            href={href}
            data-fancybox={`photo-group-${data.id}`}
            data-caption={data.title}
            title={img.imageTitle || data.title}
            style={{ display: 'none' }}
          />
        );
      })}
    </div>
  );
};

export default HomePhotoCard;
