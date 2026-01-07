import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLocale } from 'next-intl/server';

import { footerDecoration } from '@/assets/mockdata/images';
import { getHeaderData } from '@/lib/getHeaderData';
import { getTranslations } from '@/lib/getTranslations';

import ContactBox from '../FooterContactBoxContainer/FooterContactBox/ContactBox';
import FooterMenu from '../FooterMenuContainer/FooterMenu/FooterMenu';

import styles from './Footer.module.scss';

const Footer = async () => {
  const { footerLinksData } = await getHeaderData();
  const locale = await getLocale();
  const translate = await getTranslations(locale);
  return (
    <footer className={styles['footer']}>
      <div className={styles['footer-container'] + ' p-lr'}>
        <div className={styles['footer-main']}>
          <ContactBox />
          <FooterMenu footerLinksData={footerLinksData} />
          <div className={styles['footer-right']}>
            <Link href="" className={styles['right-link']}>
              {translate.survey_platform}
              <div className={styles['icon']}>
                <img src="/icons/arrowRightBlue2.svg" alt="" />
              </div>
            </Link>
            <Link href="" className={styles['right-link']}>
              {translate.online_application}
              <div className={styles['icon']}>
                <img src="/icons/arrowRightBlue2.svg" alt="" />
              </div>
            </Link>
            <Link href="" className={styles['right-link']}>
              {translate.hotline}
              <div className={styles['icon']}>
                <img src="/icons/arrowRightBlue2.svg" alt="" />
              </div>
            </Link>
          </div>
        </div>
        <div className={styles['copy-right']}>
          <p>{translate.all_rights_reserved}</p>
        </div>
      </div>
      <Image src={footerDecoration as string} alt="" className={styles['footerDecoration']} />
    </footer>
  );
};

export default Footer;
