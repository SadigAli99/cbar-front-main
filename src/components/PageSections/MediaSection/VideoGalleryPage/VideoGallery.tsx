'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

import MediaVideoCard from '@/components/Features/MediaComponents/MediaVideoCard/MediaVideoCard';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Pagination from '@/components/ui/Pagination/Pagination';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { VideoGalleryInterface, VideoGalleryProps } from './models';

import styles from './VideoGallery.module.scss';

type FancyboxAPI = {
  bind: (target: HTMLElement | string, selectorOrOptions?: unknown, optionsMaybe?: unknown) => void;
  destroy: () => void;
};
const VideoGallery: React.FC<VideoGalleryProps> = ({
  videoData,
  breadCrumb,
  pageTitle,
  titleHome,
}) => {
  const [page, setPage] = useState<number>(1);
  const [data, setData] = useState<VideoGalleryInterface>(videoData);
  const router = useRouter();
  const locale = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const fancyboxRef = useRef<FancyboxAPI | null>(null);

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
      title: pageTitle,
    },
  ];

  const handlePageChange = async (selectedPage: number): Promise<void> => {
    setPage(selectedPage);

    const params: Record<string, string> = { Page: String(selectedPage) };
    const query = new URLSearchParams(params).toString();

    router.push(`?${query}`, { scroll: false });

    const res = await fetch(`/api/proxy/Media/video?${query}`, {
      headers: { 'Accept-Language': locale },
    });

    const json = (await res.json()) as VideoGalleryInterface;
    setData(json);

    // 💡 DOM render tamamlandıqdan sonra Fancybox yenidən bind olunur
    setTimeout(() => {
      if (fancyboxRef.current && containerRef.current) {
        fancyboxRef.current.bind(containerRef.current, '[data-fancybox]');
      }
    }, 50);
  };

  return (
    <div className={`${styles['mediaVideos-container']} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles['mediaVideos-head']}>
        <h1 className={styles['title']}>{pageTitle}</h1>
        <Print />
      </div>
      {data.data && data.data.length > 0 && (
        <div className={`${styles.mediaVideos} print-area`} ref={containerRef}>
          {data.data.map((videoItem) => (
            <MediaVideoCard data={videoItem} key={videoItem.id} />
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

export default VideoGallery;
