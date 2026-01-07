'use client';

import React from 'react';
import Image, { StaticImageData } from 'next/image';

import { PhotoItemInterface } from '../../HomeComponents/HomeMediaComponents/HomePhotosComponents/HomePhotoCard/models';

import '@fancyapps/ui/dist/fancybox/fancybox.css';
import styles from './MediaPhotoCard.module.scss';

const fallbackImage = '/images/no-image.png'; // 🔥 Fallback

const MediaPhotoCard: React.FC<{ data: PhotoItemInterface }> = ({ data }) => {
  const getImageSrc = (img: string | StaticImageData | undefined) => {
    if (!img) return '';
    return typeof img === 'string' ? img : img.src;
  };

  const mainSrc = getImageSrc(data.image) || getImageSrc(data.images?.[0]?.image) || fallbackImage; // 💡 Şəkil yoxdursa fallback göstər

  const altText = data.imageAlt || data.title || 'Image';
  const titleText = data.imageTitle || data.title || 'Image';

  return (
    <div className={styles['photo-card']}>
      <a
        href={mainSrc !== fallbackImage ? mainSrc : undefined} // ⚠ Fallbacksız fancybox açılmasın
        {...(mainSrc !== fallbackImage && {
          'data-fancybox': `photo-group-${data.id}`,
          'data-caption': data.title,
        })}
        title={titleText}
        className={styles['card-cover-link']}
      >
        <Image src={mainSrc} alt={altText} title={titleText} width={392} height={250} unoptimized />
        <div className={styles['content']}>
          <h3>{data.title}</h3>
          <p>{data.date}</p>
        </div>
      </a>

      {data.images?.length > 0 &&
        data.images.map((img) => {
          const href = getImageSrc(img.image);
          if (!href) return null;
          return (
            <a
              key={img.id}
              href={href}
              data-fancybox={`photo-group-${data.id}`}
              data-caption={data.title}
              aria-hidden="true"
              tabIndex={-1}
              style={{ display: 'none' }}
            >
              {/* Screen reader üçün gizli content */}
              <span style={{ display: 'none' }}>{data.title}</span>
            </a>
          );
        })}
    </div>
  );
};

export default MediaPhotoCard;
