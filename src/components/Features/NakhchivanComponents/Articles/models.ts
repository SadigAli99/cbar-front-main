export interface Images {
  id: number;
  image: string;
}

export interface ArticleItem {
  id: number;
  title: string;
  content: string;
  images: Images[];
}
