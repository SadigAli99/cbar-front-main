import { Montserrat } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';

import Footer from '@/components/ui/Footer/FooterContainer/Footer';
import HeaderWrapper from '@/components/ui/HeaderContainer/Header/HeaderWrapper';
import OtherInformationWrapper from '@/components/ui/OtherInformationContainer/OtherInformation/OtherInformationWrapper';
import { routing } from '@/i18n/routing';
import { getTranslations } from '@/lib/getTranslations';

import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  // weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const messages = await getTranslations(locale);
  return (
    <html lang={locale}>
      <body className={montserrat.className}>
        <NextIntlClientProvider messages={messages}>
          <HeaderWrapper />
          {children}
          <OtherInformationWrapper />
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
