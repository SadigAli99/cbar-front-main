import { StaticImageData } from 'next/image';

export interface RegionalOffice {
  id: number;
  title: string;
  leader: string;
  address: string;
  phone: string;
  image: StaticImageData | string;
  statute: string;
}
