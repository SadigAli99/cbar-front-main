'use client';

import React from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useLocale } from 'next-intl';

import { useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

import styles from './Language.module.scss';

const LOCALE_PREFIX = /^\/(az|en)(?=\/|$)/;

const Language: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();
  const locale = useLocale();
  const raw = pathname.replace(LOCALE_PREFIX, '');
  const pathWithoutLocale = raw.startsWith('/') ? raw : `/${raw}`;

  const changeLocale = (nextLocale: string) => {
    const q = search.toString();
    const target = q ? `${pathWithoutLocale}?${q}` : pathWithoutLocale;
    router.replace(target, { locale: nextLocale });
  };

  return (
    <div className={styles['language']}>
      {routing.locales.map((l, idx) => (
        <React.Fragment key={l}>
          <button
            type="button"
            className={`${styles['lang-item']} ${locale === l ? styles['active'] : ''}`}
            onClick={() => changeLocale(l)}
            disabled={locale === l}
            aria-current={locale === l ? 'page' : undefined}
          >
            {l.toUpperCase()}
          </button>
          {idx === 0 && <div className={styles['line']} />}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Language;
