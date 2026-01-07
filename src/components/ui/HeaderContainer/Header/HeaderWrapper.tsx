import React from 'react';
import { getLocale } from 'next-intl/server';

import { getHeaderData } from '@/lib/getHeaderData';

import { LogoInterface } from '../../Logo/models';
import { SocialMediaItem } from '../../SocialMedia/models';

import Header from './Header';

const HeaderWrapper = async () => {
  const { headerLinksData, navbarLinksData, asideMenuData } = await getHeaderData();
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL!;

  // 🔹 Logo və SocialMedia fetch paralel getsin
  const [logoRes, socialsRes] = await Promise.all([
    fetch(`${baseUrl}/logo`, {
      headers: { 'Accept-Language': locale },
      cache: 'no-store',
    }),
    fetch(`${baseUrl}/socials`, {
      headers: { 'Accept-Language': locale },
      cache: 'no-store',
    }),
  ]);

  if (!logoRes.ok || !socialsRes.ok) {
    throw new Error('Failed to fetch Header data');
  }

  const [logoData, socialMediaData] = (await Promise.all([logoRes.json(), socialsRes.json()])) as [
    LogoInterface,
    SocialMediaItem[],
  ];
  return (
    <Header
      asideMenuData={asideMenuData}
      headerLinksData={headerLinksData}
      navbarLinksData={navbarLinksData}
      logo={logoData.headerLogo}
      socialMediaData={socialMediaData}
    />
  );
};

export default HeaderWrapper;
