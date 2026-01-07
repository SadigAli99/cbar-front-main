import { LeaderCardInterface } from '@/components/Features/AboutComponents/LeaderCard/models';

import { ContactItem, DetailItem } from '../LeaderMain/models';

export interface LeaderDetailInterface {
  chairman: LeaderCardInterface;
  director: Director;
  otherDirectors?: LeaderCardInterface[];
  otherManager?: LeaderCardInterface[];
}
export interface Director extends LeaderCardInterface {
  contacts: ContactItem[];
  details: DetailItem[];
}
