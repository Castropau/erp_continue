import { TaskNoteRowProps } from "@/interfaces/TaskNote";
import { useFormikContext } from "formik";
import { memo, useState, useCallback, useEffect } from "react";
import SubNoteRow from "./SubNoteRow";

export const TaskNoteRow = memo(
  ({
    note,
    index,
    removeNote,
    pushSubItem,
    removeSubItem,
  }: TaskNoteRowProps) => {
    const { setFieldValue } = useFormikContext();

    const [desc, setDesc] = useState(note.description || "");
    const [order, setOrder] = useState(note.order ?? 0);

    useEffect(() => {
      setDesc(note.description || "");
      setOrder(note.order ?? 0);
    }, [note.description, note.order]);

    const handleBlurDesc = useCallback(() => {
      setFieldValue(`task_notes[${index}].description`, desc);
    }, [desc, index, setFieldValue]);

    const handleBlurOrder = useCallback(() => {
      setFieldValue(`task_notes[${index}].order`, order);
    }, [order, index, setFieldValue]);

    return (
      <div className="p-3 rounded-md space-y-2">
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(Number(e.target.value))}
            onBlur={handleBlurOrder}
            className="input w-24"
            placeholder="Order"
          />
          <input
            type="text"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            onBlur={handleBlurDesc}
            className="input flex-1"
            placeholder="Note description"
          />
          <button
            type="button"
            onClick={removeNote}
            className="text-red-600 text-xs hover:underline"
          >
            Remove Note
          </button>
        </div>

        {note.items.map((_, subIndex) => (
          <SubNoteRow
            key={subIndex}
            index={index}
            subIndex={subIndex}
            onRemove={removeSubItem(subIndex)}
          />
        ))}

        <button
          type="button"
          onClick={pushSubItem}
          className="text-blue-600 text-xs hover:underline"
        >
          + Add Sub Item
        </button>
      </div>
    );
  }
);

TaskNoteRow.displayName = "TaskNoteRow";
