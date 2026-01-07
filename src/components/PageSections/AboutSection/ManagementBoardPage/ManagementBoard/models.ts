import { LeaderCardInterface } from '@/components/Features/AboutComponents/LeaderCard/models';

import { Chairman } from '../ChairmanCard/models';

export interface ManagementBoardProps {
  chairmans: Chairman[];
  viceChairmans: LeaderCardInterface[];
}
