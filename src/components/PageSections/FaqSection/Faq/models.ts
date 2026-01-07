import { FaqItemInterface } from '@/components/Features/FaqComponents/FaqItem/models';

export interface FaqCategory {
  id: number;
  title: string;
  faqItems: FaqItemInterface[];
}

export interface FaqInterface {
  categories: FaqCategory[];
  video: {
    title: string;
    videoUrl: string;
    playlistUrl: string;
  };
}
export interface FaqProps {
  data: FaqInterface;
  pageTitle: string;
  titleHome: string;
}
