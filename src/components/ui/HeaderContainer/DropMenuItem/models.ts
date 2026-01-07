import { MenuItem } from '@/lib/getHeaderData';

type DropMenuVariant = 'header' | 'navbar' | 'mobile';

export interface MenuItemProps {
  data: MenuItem;
  mobile: boolean;
  depth?: number;
  openByDepth?: { [depth: number]: number | null };
  onOpenChange?: (depth: number, id: number | null) => void;
  variant: DropMenuVariant;
}
