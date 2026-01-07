import React from 'react';
import { getLocale } from 'next-intl/server';

import { SocialMediaItem } from './models';
import SocialMedia from './SocialMedia';

const SocialMediaWrapper = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // 🔹 API fetch
  const res = await fetch(`${baseUrl}/socials`, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch Social Media data');
  }

  const socialMediaData = (await res.json()) as SocialMediaItem[];

  return <SocialMedia socialMediaData={socialMediaData} />;
};

export default SocialMediaWrapper;
