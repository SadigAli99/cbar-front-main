import { InternshipDirectionInterface } from '@/components/Features/InternshipComponents/InternshipDirection/models';
import { ProgramDetailsInterface } from '@/components/Features/InternshipComponents/ProgramDetails/models';
import { Volunteer } from '@/components/Features/InternshipComponents/Volunteers/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface InternshipInterface {
  text: string;
  internshipDirection: InternshipDirectionInterface;
  programDetails: ProgramDetailsInterface;
  volunteer: Volunteer;
}
export interface InternshipProps {
  data: InternshipInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
