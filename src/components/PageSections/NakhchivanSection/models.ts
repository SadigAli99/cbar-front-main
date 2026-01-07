import { ArticleItem } from '@/components/Features/NakhchivanComponents/Articles/models';
import { NakhcivanContactInterface } from '@/components/Features/NakhchivanComponents/NakhcivanContact/models';
import { FileCardInterface } from '@/components/ui/FileCard/models';

import { BaseStatisticInterface } from '../StatisticsSection/GeneralStatisticsModels';

interface Generic<T> {
  id: number;
  type: string;
  data: T;
}

export interface NakhcivanInterface {
  bulletin: Generic<BaseStatisticInterface[]>;
  publications: Generic<FileCardInterface[]>;
  haydaraliyev: Generic<ArticleItem[]>;
  events: Generic<ArticleItem[]>;
  contactus: Generic<NakhcivanContactInterface>;
}
export interface NakhcivanProps {
  data: NakhcivanInterface;
  pageTitle: string;
  titleHome: string;
}
