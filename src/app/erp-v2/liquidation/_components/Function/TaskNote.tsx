// // TaskNotesList.tsx
// "use client";

// import React, { useCallback, useDeferredValue } from "react";
// import { FieldArray, useFormikContext } from "formik";
// import { TaskNote } from "@/interfaces/TaskNote";

// interface TaskNotesListProps {
//   values: { task_notes: TaskNote[] };
// }

// export const TaskNotesList = ({ values }: TaskNotesListProps) => {
//   const { setFieldValue } = useFormikContext();
//   const deferredNotes = useDeferredValue(values.task_notes);

//   const handleRemoveNote = useCallback(
//     (index: number, arrayHelpers: any) => () => arrayHelpers.remove(index),
//     []
//   );

//   const handlePushSubItem = useCallback(
//     (index: number) => () => {
//       setFieldValue(`task_notes[${index}].items`, (prev: TaskItem[]) => [
//         ...prev,
//         { order: 0, description: "" },
//       ]);
//     },
//     [setFieldValue]
//   );

//   const handleRemoveSubItem = useCallback(
//     (index: number, subIndex: number, items: TaskItem[]) => () => {
//       const newItems = [...items];
//       newItems.splice(subIndex, 1);
//       setFieldValue(`task_notes[${index}].items`, newItems);
//     },
//     [setFieldValue]
//   );

//   return (
//     <FieldArray name="task_notes">
//       {(arrayHelpers) => (
//         <div className="space-y-3 mt-6">
//           {deferredNotes.map((note, index) => (
//             <MemoizedTaskNoteRow
//               key={index}
//               note={note}
//               index={index}
//               removeNote={handleRemoveNote(index, arrayHelpers)}
//               pushSubItem={handlePushSubItem(index)}
//               removeSubItem={(subIndex) =>
//                 handleRemoveSubItem(index, subIndex, note.items)
//               }
//             />
//           ))}

//           <button
//             type="button"
//             onClick={() =>
//               arrayHelpers.push({
//                 order: 0,
//                 description: "",
//                 items: [{ order: 0, description: "" }],
//               })
//             }
//             className="text-xs text-blue-600 hover:underline"
//           >
//             + Add Note
//           </button>
//         </div>
//       )}
//     </FieldArray>
//   );
// };

// // TaskNoteRow.tsx
