import { MenuItem } from '@/lib/getHeaderData';

export interface SubMenuItemProps {
  item: MenuItem;
  depth: number;
  isExpanded: boolean;
  expandedMap: { [key: number]: number | null };
  toggleExpand: (depth: number, id: number) => void;
}
