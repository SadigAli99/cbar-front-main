'use client';

import React, { useEffect, useRef } from 'react';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';

import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { CBAR100Props } from './models';

import '@fancyapps/ui/dist/fancybox/fancybox.css';
import styles from './CBAR100Photos.module.scss';

const CBAR100Photos: React.FC<CBAR100Props> = ({ photos, breadCrumb, pageTitle, titleHome }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;

    void (async () => {
      const { Fancybox } = await import('@fancyapps/ui');
      if (!mounted || !containerRef.current) return;

      Fancybox.bind(containerRef.current, '[data-fancybox]', {
        dragToClose: true,
      });
    })();

    return () => {
      mounted = false;
      void import('@fancyapps/ui').then(({ Fancybox }) => {
        Fancybox.destroy();
      });
    };
  }, []);

  const toHref = (img: string | StaticImageData): string =>
    typeof img === 'string' ? img : img.src;

  const mediaModul = breadCrumb.find((item) => item.url === ROUTES.media);
  const subMenu = mediaModul?.children?.find((item) => item.url === ROUTES.mediaEvent);
  const subMenu2 = subMenu?.children?.find((item) => item.url === ROUTES.cbar100);

  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: mediaModul?.url ? (
        <Link href={mediaModul.url}>{mediaModul.title}</Link>
      ) : (
        mediaModul?.title
      ),
      menu: mediaModul?.children
        ? {
            items: mediaModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: subMenu?.url ? <Link href={subMenu.url}>{subMenu.title}</Link> : subMenu?.title,
      menu: subMenu?.children
        ? {
            items: subMenu.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: subMenu2?.url ? <Link href={subMenu2.url}>{subMenu2.title}</Link> : subMenu2?.title,
      menu: subMenu?.children
        ? {
            items: subMenu2?.children?.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: pageTitle,
    },
  ];
  return (
    <div className={`${styles['cbar100Photos-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['cbar100Photos-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>

      {photos && photos?.length > 0 && (
        <div className={`${styles.photoGallery} print-area`} ref={containerRef}>
          {photos.map((photo) => {
            const href = toHref(photo.image);
            return (
              <div className={styles['photo-card']} key={photo.id}>
                <a href={href} data-fancybox="gallery" className={styles['photo-card-link']}>
                  <Image
                    src={photo.image} // Image için union sorun değil
                    alt=""
                    width={392}
                    height={250}
                    unoptimized
                  />
                </a>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CBAR100Photos;
