import type { ItemType } from 'antd/es/breadcrumb/Breadcrumb';

import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface GeneralLegalActInnerInterface {
  note?: string;
  files: FileCardInterface[];
}

export interface GeneralLegalActInnerProps {
  dataInner: GeneralLegalActInnerInterface;
  breadcrumbItems: ItemType[];
  title: string;
}
