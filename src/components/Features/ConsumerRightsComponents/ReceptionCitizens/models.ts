import { TabInterface } from '../DesktopTab/models';

export interface ReceptionCitizensInterface {
  id: number;
  title: string;
  tabs?: TabInterface[];
  description?: string;
  links?: {
    id: number;
    linkName: string;
    url: string;
  }[];
  videos?: {
    id: number;
    url: string;
  }[];
}
