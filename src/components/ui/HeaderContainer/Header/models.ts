import { MenuItem } from '@/lib/getHeaderData';

import { SocialMediaItem } from '../../SocialMedia/models';

export interface HeaderInterface {
  headerLinksData: MenuItem[];
  navbarLinksData: MenuItem[];
  asideMenuData: MenuItem[];
  socialMediaData: SocialMediaItem[];
  logo: string;
}
