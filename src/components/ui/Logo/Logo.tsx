'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from 'next-intl';

import { ROUTES } from '@/lib/routes';

const Logo: React.FC<{ logo: string }> = ({ logo }) => {
  const locale = useLocale();

  return (
    logo && (
      <Link href={`/${locale}${ROUTES.home}`} className="logo">
        <Image src={logo} alt="logo" unoptimized width={100} height={50} />
      </Link>
    )
  );
};

export default Logo;
