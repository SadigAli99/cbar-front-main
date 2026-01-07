import { MenuItem } from '@/lib/getHeaderData';

export interface AsideRightPanelProps {
  activeItem: MenuItem | undefined;
  expandedMap: { [key: number]: number | null };
  toggleExpand: (depth: number, id: number) => void;
}
