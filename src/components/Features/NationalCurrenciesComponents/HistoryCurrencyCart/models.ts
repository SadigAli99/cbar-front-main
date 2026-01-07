import { StaticImageData } from 'next/image';

export interface HistoryCurrencyCartInterface {
  id: number;
  frontImage: StaticImageData | string;
  backImage: StaticImageData | string;
}
