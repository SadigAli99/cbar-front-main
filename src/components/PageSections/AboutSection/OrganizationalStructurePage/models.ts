import { StatuteInterface } from '@/components/Features/AboutComponents/StatuteAccordion/models';

export interface OrgStructureInterface {
  structureCaption: {
    image: string;
    description: string;
  };
  statutes: StatuteInterface[];
}
