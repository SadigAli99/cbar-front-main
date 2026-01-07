import { StaticImageData } from 'next/image';

export interface CoinFeaturesInterface {
  characteristicsInfo: string;
  characteristics: {
    id: number;
    label: string;
    value: string;
  }[];
  imageFront: StaticImageData | string;
  imageBack: StaticImageData | string;
}
