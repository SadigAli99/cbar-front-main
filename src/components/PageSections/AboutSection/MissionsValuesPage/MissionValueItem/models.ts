import { StaticImageData } from 'next/image';

export interface MissionItemInterface {
  id: number;
  icon: StaticImageData;
  title: string;
  description: string;
}
