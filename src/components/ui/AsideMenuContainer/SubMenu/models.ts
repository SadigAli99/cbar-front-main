import { MenuItem } from '@/lib/getHeaderData';

export interface SubMenuProps {
  items?: MenuItem[];
  depth: number;
  expandedMap: { [key: number]: number | null };
  toggleExpand: (depth: number, id: number) => void;
}
