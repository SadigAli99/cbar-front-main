import { MenuItem } from '@/lib/getHeaderData';

export interface AsideMainLinkProps {
  item: MenuItem;
  isActive: boolean;
  onHover: () => void;
}
