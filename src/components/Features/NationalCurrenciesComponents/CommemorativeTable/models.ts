import { StaticImageData } from 'next/image';

export interface CommemorativeCurrencyItem {
  id: number;
  image: StaticImageData | string;
  name: string;
  metal: string;
  weight: string;
  price: string;
  units: number;
}
