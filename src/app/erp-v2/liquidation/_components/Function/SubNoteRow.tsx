"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useFormikContext } from "formik";
import { SubNoteRowProps, TaskNote } from "@/interfaces/TaskNote";

interface FormValues {
  task_notes: TaskNote[];
}

const SubNoteRow = ({ index, subIndex, onRemove }: SubNoteRowProps) => {
  const { values, setFieldValue } = useFormikContext<FormValues>();

  const initialDesc =
    values.task_notes?.[index]?.items?.[subIndex]?.description || "";
  const initialOrder =
    values.task_notes?.[index]?.items?.[subIndex]?.order || 0;

  const [desc, setDesc] = useState(initialDesc);
  const [order, setOrder] = useState(initialOrder);

  useEffect(() => {
    setDesc(initialDesc);
    setOrder(initialOrder);
  }, [initialDesc, initialOrder]);

  const handleBlurDescription = useCallback(() => {
    setFieldValue(`task_notes[${index}].items[${subIndex}].description`, desc);
  }, [desc, index, subIndex, setFieldValue]);

  const handleBlurOrder = useCallback(() => {
    setFieldValue(`task_notes[${index}].items[${subIndex}].order`, order);
  }, [order, index, subIndex, setFieldValue]);

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        value={order}
        onChange={(e) => setOrder(Number(e.target.value))}
        onBlur={handleBlurOrder}
        className="input w-20"
        placeholder="Order"
      />
      <input
        type="text"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        onBlur={handleBlurDescription}
        className="input flex-1"
        placeholder="Sub item"
      />
      <button
        type="button"
        onClick={onRemove}
        className="text-red-600 text-xs hover:underline"
      >
        Remove
      </button>
    </div>
  );
};

export default React.memo(SubNoteRow);
