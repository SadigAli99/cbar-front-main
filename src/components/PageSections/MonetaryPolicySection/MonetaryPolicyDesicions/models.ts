import { DesicionInterface } from '@/components/Features/MonetaryPolicyComponents/DesicionItem/models';
import { DesicionTableSection } from '@/components/Features/MonetaryPolicyComponents/DesicionTable/models';
import { PosterItem } from '@/components/Features/MonetaryPolicyComponents/Posters/models';

export interface MonetaryDesicionInterface {
  decision: DesicionInterface[];
  desicionTable: DesicionTableSection;
  posters: PosterItem[];
}
