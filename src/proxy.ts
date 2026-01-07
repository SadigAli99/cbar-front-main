import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';

import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // bütün köhnə /moneymarks/... URL-lər
  if (pathname.startsWith('/moneymarks/')) {
    const newUrl = request.nextUrl.clone();
    newUrl.pathname = `/national-currency${pathname}`;
    newUrl.search = search;
    return NextResponse.redirect(newUrl, 301);
  }

  // digərləri üçün next-intl
  return intlMiddleware(request);
}

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};
