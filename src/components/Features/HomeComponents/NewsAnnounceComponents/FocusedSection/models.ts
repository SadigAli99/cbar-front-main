import type { NewsInterface } from '../NewsItem/models';

export interface FocusedNewsInterface {
  focused: NewsInterface;
  otherNews: NewsInterface[];
}
