'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

import styles from './HeaderSearch.module.scss';

const HeaderSearch = () => {
  const t = useTranslations();
  const router = useRouter();
  const [value, setValue] = useState('');
  const handleSearch = () => {
    if (!value.trim()) return;
    router.push(`/search?query=${value}`);
  };
  return (
    <div className={styles['header-search']}>
      <input
        type="text"
        placeholder={t('search')}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />
      <button className={styles['headerSearch']} onClick={handleSearch}>
        <img src="/icons/search-blue.svg" alt="" />
      </button>
    </div>
  );
};

export default HeaderSearch;
