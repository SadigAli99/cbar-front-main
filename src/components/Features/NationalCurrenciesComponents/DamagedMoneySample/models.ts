import { StaticImageData } from 'next/image';

export interface DamagedMoneyInterface {
  id: number;
  image: StaticImageData | string;
  description: string;
}
