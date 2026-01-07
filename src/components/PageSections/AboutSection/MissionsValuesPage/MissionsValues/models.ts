import { MissionItemInterface } from '../MissionValueItem/models';

export interface MissionsValuesInterface {
  missionCaption: {
    title: string;
    text: string;
  };
  missions: MissionItemInterface[];
}
