import { StaticImageData } from 'next/image';

export interface LeaderCardInterface {
  id: number;
  slug: string;
  image: StaticImageData;
  fullName: string;
  position: string;
  type: number;
}

export interface LeaderCardProps {
  data: LeaderCardInterface;
  basePath: 'management-board' | 'leadership';
}
