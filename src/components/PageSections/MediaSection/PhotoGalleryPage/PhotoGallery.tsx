'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

import MediaPhotoCard from '@/components/Features/MediaComponents/MediaPhotoCard/MediaPhotoCard';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Pagination from '@/components/ui/Pagination/Pagination';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { PhotoGalleryInterface, PhotoGalleryProps } from './models';

import styles from './PhotoGallery.module.scss';

// Fancybox minimal API tipi
type FancyboxAPI = {
  bind: (target: HTMLElement | string, selectorOrOptions?: unknown, optionsMaybe?: unknown) => void;
  destroy: () => void;
};

const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  photoData,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  const [page, setPage] = useState<number>(1);
  const [data, setData] = useState<PhotoGalleryInterface>(photoData);
  const router = useRouter();
  const locale = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const fancyboxRef = useRef<FancyboxAPI | null>(null);

  // 🔹 İlk dəfə Fancybox bind olunur
  useEffect(() => {
    let isMounted = true;

    void (async () => {
      const mod = await import('@fancyapps/ui');
      if (!isMounted || !containerRef.current) return;

      const Fancybox = (mod as { Fancybox: FancyboxAPI }).Fancybox;
      fancyboxRef.current = Fancybox;

      Fancybox.bind(containerRef.current, '[data-fancybox]', {
        dragToClose: true,
      });
    })();

    return () => {
      isMounted = false;
      fancyboxRef.current?.destroy();
      fancyboxRef.current = null;
    };
  }, []);

  const mediaModul = breadCrumb.find((item) => item.url === ROUTES.media);

  // 🔹 Breadcrumb
  const breadcrumbItems = [
    { title: <Link href="/">{titleHome}</Link> },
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
    { title: pageTitle },
  ];

  // 🔥 Pagination ilə fetch + Fancybox yenidən bind
  const handlePageChange = async (selectedPage: number): Promise<void> => {
    setPage(selectedPage);

    const params: Record<string, string> = { Page: String(selectedPage) };
    const query = new URLSearchParams(params).toString();

    router.push(`?${query}`, { scroll: false });

    const res = await fetch(`/api/proxy/Media/photo?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const json = (await res.json()) as PhotoGalleryInterface;
    setData(json);

    // 💡 DOM render tamamlandıqdan sonra Fancybox yenidən bind olunur
    setTimeout(() => {
      if (fancyboxRef.current && containerRef.current) {
        fancyboxRef.current.bind(containerRef.current, '[data-fancybox]');
      }
    }, 50);
  };

  return (
    <div className={`${styles['mediaPhotos-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />

      <div className={styles['mediaPhotos-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>

      {data.data && data.data.length > 0 && (
        <div className={`${styles['photoGallery']} print-area`} ref={containerRef}>
          {data.data.map((photo) => (
            <MediaPhotoCard key={photo.id} data={photo} />
          ))}
        </div>
      )}

      <Pagination
        currentPage={page}
        totalPages={data.totalPageCount}
        onPageChange={(value) => void handlePageChange(value)}
      />
    </div>
  );
};

export default PhotoGallery;
