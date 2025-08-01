"use client";

import React, { useCallback, useDeferredValue } from "react";
import { FieldArrayRenderProps, useFormikContext } from "formik";

import { TaskNote } from "@/interfaces/TaskNote";
import { TaskNoteRow } from "./TaskNoteRow";

interface TaskNotesListProps {
  values: { task_notes: TaskNote[] };
  noteHelpers: FieldArrayRenderProps;
}

export const TaskNotesList = ({ values, noteHelpers }: TaskNotesListProps) => {
  const { setFieldValue } = useFormikContext();
  const deferredNotes = useDeferredValue(values.task_notes);

  const handleRemoveNote = useCallback(
    (index: number) => () => noteHelpers.remove(index),
    [noteHelpers]
  );

  const handlePushSubItem = useCallback(
    (index: number) => () => {
      const prevItems = values.task_notes[index]?.items ?? [];
      const newItems = [...prevItems, { order: 0, description: "" }];
      setFieldValue(`task_notes[${index}].items`, newItems);
    },
    [setFieldValue, values.task_notes]
  );

  const handleRemoveSubItem = useCallback(
    (index: number, subIndex: number) => () => {
      const currentItems = values.task_notes[index]?.items ?? [];
      const newItems = [...currentItems];
      newItems.splice(subIndex, 1);
      setFieldValue(`task_notes[${index}].items`, newItems);
    },
    [setFieldValue, values.task_notes]
  );

  return (
    <div className="space-y-3 mt-6">
      {deferredNotes.map((note, index) => (
        <TaskNoteRow
          key={index}
          note={note}
          index={index}
          removeNote={handleRemoveNote(index)}
          pushSubItem={handlePushSubItem(index)}
          removeSubItem={(subIndex) => handleRemoveSubItem(index, subIndex)}
        />
      ))}

      <button
        type="button"
        onClick={() =>
          noteHelpers.push({
            order: 0,
            description: "",
            items: [{ order: 0, description: "" }],
          })
        }
        className="text-xs text-blue-600 hover:underline"
      >
        + Add Note
      </button>
    </div>
  );
};
