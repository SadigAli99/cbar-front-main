import { FileCardInterface } from '@/components/ui/FileCard/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface InterviewsSpeechInterface {
  data: FileCardInterface[];
  totalPageCount: number;
}
export interface InterviewsSpeechProps {
  interviews: InterviewsSpeechInterface;
  breadCrumb: MenuItem[];
  pageTitle: string;
  titleHome: string;
}
