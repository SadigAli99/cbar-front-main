import { getLocale } from 'next-intl/server';

import DigitalPortals from '@/components/Features/HomeComponents/DigitalPortalsComponents/DigitalPortals/DigitalPortals';
import DocumentReports from '@/components/Features/HomeComponents/DocumentReportsComponents/DocumentReports/DocumentReports';
import Hero from '@/components/Features/HomeComponents/HeroComponenets/Hero/Hero';
import HomeMedia from '@/components/Features/HomeComponents/HomeMediaComponents/HomeMedia/HomeMedia';
import HomeStatistics from '@/components/Features/HomeComponents/HomeStatisticsComponents/HomeStatistics/HomeStatistics';
import NewsAnnounce from '@/components/Features/HomeComponents/NewsAnnounceComponents/NewsAnnounce/NewsAnnounce';

import type { HomeInterface } from './models';

const HomePage: React.FC = async () => {
  const locale = await getLocale();
  const baseUrl = process.env.API_BASE_URL;

  // fetch ilə data götürürük
  const res = await fetch(`${baseUrl}/Home`, {
    headers: { 'Accept-Language': locale },
    // SSR cache control
    next: { revalidate: 60 }, // 60 saniyədə bir yenilə
  });

  if (!res.ok) {
    throw new Error('Failed to fetch home data');
  }

  const homeData = (await res.json()) as HomeInterface;

  return (
    <div>
      <Hero heroData={homeData.hero} />
      <HomeStatistics statisticsData={homeData.statistics} />
      <NewsAnnounce newsAnnounceData={homeData.homeNews} />
      <DigitalPortals digitalPortalData={homeData.digitalPortals} />
      <HomeMedia photosData={homeData.photos} videosData={homeData.videos} />
      <DocumentReports documentReports={homeData.documentReport} />
    </div>
  );
};

export default HomePage;
