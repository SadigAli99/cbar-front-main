import { DigitalPortalsInterface } from '@/components/Features/HomeComponents/DigitalPortalsComponents/DigitalPortals/models';
import { ReportsItemInterface } from '@/components/Features/HomeComponents/DocumentReportsComponents/DocumentReportsItem/models';
import { HeroContent } from '@/components/Features/HomeComponents/HeroComponenets/HeroContent/models';
import { HeroSlideInterface } from '@/components/Features/HomeComponents/HeroComponenets/HeroSlide/models';
import { PhotoItemInterface } from '@/components/Features/HomeComponents/HomeMediaComponents/HomePhotosComponents/HomePhotoCard/models';
import { VideoItemInterface } from '@/components/Features/HomeComponents/HomeMediaComponents/HomeVideosComponents/HomeVideoCard/models';
import { BankNotes } from '@/components/Features/HomeComponents/HomeStatisticsComponents/CentralBankNoteComponents/CentralBankNotes/models';
import { MoneyMarketInterface } from '@/components/Features/HomeComponents/HomeStatisticsComponents/MoneyMarketComponents/MoneyMarket/models';
import { YieldCurveItem } from '@/components/Features/HomeComponents/HomeStatisticsComponents/YieldCurveComponents/YieldCurveChart/models';
import { AnnounceInterface } from '@/components/Features/HomeComponents/NewsAnnounceComponents/AnnounceItem/models';
import { InterviewInterface } from '@/components/Features/HomeComponents/NewsAnnounceComponents/InterviewItem/models';
import { NewsInterface } from '@/components/Features/HomeComponents/NewsAnnounceComponents/NewsItem/models';

export interface HeroProps {
  heroContent: HeroContent;
  heroSlide: HeroSlideInterface;
}
export interface StatisticsProps {
  bankNotes: BankNotes;
  moneyMarketData: MoneyMarketInterface;
  yieldData: YieldCurveItem[];
}
export interface HomeNewsProps {
  focused: NewsInterface;
  news: NewsInterface[];
  advertisement: AnnounceInterface[];
  interviews: InterviewInterface[];
}

export interface HomeInterface {
  hero: HeroProps;
  statistics: StatisticsProps;
  homeNews: HomeNewsProps;
  digitalPortals: DigitalPortalsInterface;
  documentReport: ReportsItemInterface[];
  photos: PhotoItemInterface[];
  videos: VideoItemInterface[];
}
