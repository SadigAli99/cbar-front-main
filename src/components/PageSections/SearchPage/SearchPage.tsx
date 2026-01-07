'use client';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';

import { SearchItemInterface } from '@/components/Features/SearchComponents/SearchItem/models';
import SearchItem from '@/components/Features/SearchComponents/SearchItem/SearchItem';

import styles from './SearchPage.module.scss';

const SearchPage = () => {
  const locale = useLocale();
  const searchParams = useSearchParams();
  const query = searchParams.get('query') ?? '';
  const t = useTranslations();
  const [data, setData] = useState<SearchItemInterface[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(`/api/proxy/Search?search=${query}`, {
        headers: { 'Accept-Language': locale },
        cache: 'no-store',
      });

      if (!res.ok) return;

      const result = (await res.json()) as SearchItemInterface[];

      setData(result);
      setTotal(result.length);
    };

    if (query) void fetchData(); // ✔ proxy + void
  }, [query, locale]);

  return (
    <div className={`${styles['search-container']} p-lr`}>
      <h1 className={styles['search-txt']}>{query}</h1>

      <div className={styles['result-count']}>
        <p>
          {t('general_search')}: <span>{total}</span> {t('result')}
        </p>
      </div>

      <div className={styles['search-results']}>
        {data.length > 0 ? (
          data.map((item) => <SearchItem key={item.id + item.url} data={item} />)
        ) : (
          <p style={{ marginTop: 20 }}>{t('no_results_found')}</p>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
