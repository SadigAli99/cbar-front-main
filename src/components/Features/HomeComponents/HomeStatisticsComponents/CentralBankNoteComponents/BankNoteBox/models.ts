export interface NoteItem {
  id: number;
  slug: string;
  desc: string;
  title: string;
}

export interface NoteItemProps {
  noteData: NoteItem;
}
