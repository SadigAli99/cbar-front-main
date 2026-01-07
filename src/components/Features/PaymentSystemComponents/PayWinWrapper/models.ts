import { StaticImageData } from 'next/image';

import { FileCardInterface } from '@/components/ui/FileCard/models';

import { FaqItemAccordionInterface } from '../../FaqComponents/FaqItemAccordion/models';

export interface PayWinInterface {
  title: string;
  image?: StaticImageData | string;
  description: string;
  files: FileCardInterface[];
  videos?: {
    id: number;
    title: string;
    videoUrl: string;
  }[];
  faq?: FaqItemAccordionInterface[];
}
