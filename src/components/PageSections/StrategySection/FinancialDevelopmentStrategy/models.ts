import { StaticImageData } from 'next/image';

export interface FinancialDevelopmentInterface {
  image: string | StaticImageData;
  title: string;
  content: string;
  file: {
    headTitle: string;
    fileTitle: string;
    url: string;
  };
}
