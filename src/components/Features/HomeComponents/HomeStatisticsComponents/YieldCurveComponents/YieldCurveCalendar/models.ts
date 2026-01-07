import { YieldCurve } from '../YieldCurveChart/models';

export interface YieldCurveCalendarProps {
  data: YieldCurve;
  selectedDates: string[];
  selectedLanguage: string;
  onDayClick: (date: string) => void;
  linkText?: string;
}
