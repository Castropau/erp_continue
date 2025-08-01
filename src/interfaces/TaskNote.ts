export interface TaskItem {
  order: number;
  description: string;
}

export interface TaskNote {
  order: number;
  description: string;
  items: TaskItem[];
}

export interface TaskNoteRowProps {
  note: TaskNote;
  index: number;
  removeNote: () => void;
  pushSubItem: () => void;
  removeSubItem: (subIndex: number) => () => void;
}

export interface SubNoteRowProps {
  index: number;
  subIndex: number;
  onRemove: () => void;
}
