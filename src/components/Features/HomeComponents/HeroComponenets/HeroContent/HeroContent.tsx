import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { getTranslations } from '@/lib/getTranslations';

import { HeroContentInterface } from './models';

import styles from './HeroContent.module.scss';

const HeroContent: React.FC<HeroContentInterface> = async ({ contentData }) => {
  const locale = await getLocale();
  const translations = await getTranslations(locale);
  return (
    <div className={`${styles['homeHero']} p-lr`}>
      {contentData.image && (
        <Image
          src={contentData.image}
          alt=""
          className={styles['heroImg']}
          width={100}
          height={100}
          unoptimized
        />
      )}
      <div className={styles['content']}>
        <h1>{contentData.title}</h1>
        {translations && (
          <Link href="/" className={styles['heroLink']}>
            {translations.more_details}
          </Link>
        )}
      </div>
    </div>
  );
};

export default HeroContent;
