import type { NoteItem } from '../BankNoteBox/models';
import { DiagramData } from '../BankNoteChart/model';

export interface BankNotes {
  time: string;
  items: NoteItem[];
  diagramData: DiagramData;
}
