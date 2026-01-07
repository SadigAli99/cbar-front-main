import { YieldCurveItem } from '@/components/Features/HomeComponents/HomeStatisticsComponents/YieldCurveComponents/YieldCurveChart/models';
import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface YieldCurveInterface {
  files: FileCardInterface[];
  yieldData: YieldCurveItem[];
}
export interface YieldCurveProps {
  data: YieldCurveInterface;
  titleHome: string;
  pageTitle: string;
}
