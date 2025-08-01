"use client";

import React, { useState, useMemo } from "react";
import { Formik, Form, Field, FieldArray } from "formik";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import LoadingSpinner from "@/components/Loading/LoadingSpinner";
import NotFound from "@/components/Error/NotFound";
import Images from "../../../../images/logo.png";

import { TotalsSummary } from "../../_components/Function/Calculation";
import { fetchLiquidationDataById } from "@/api/liquidations/fetchView";
import { UpdateView, updateView } from "@/api/liquidations/updateView";
import { fetchUserList } from "@/api/User/fetchUserList";
import MemoizedTableRows from "../../_components/Function/EditTable";
import { TaskNotesList } from "../../_components/Function/TaskNoteList";

// ==============================
// Interfaces
// ==============================

interface TableRow {
  date: string;
  particulars: string;
  expenses: number;
  cashFromAccounting: number;
  balance: number;
  vat_inclusive: boolean;
}
// interface NoteItem {
//   order: number;
//   description: string;
// }
interface FormValues {
  cash_requisition: string;
  created_by: string;
  date_created: string;
  project_name: string;
  date: string;
  remitted_by: number;
  received_by: number;
  tableRows: TableRow[];
  task_notes: TaskNote[];
}
interface TaskNote {
  order: number;
  description: string;
  items: SubItem[];
}
interface SubItem {
  order: number;
  description: string;
}
interface User {
  id: number;
  full_name: string;
}

// interface TableRowProps {
//   index: number;
//   row: TableRow;
//   balance: string;
//   onChange: (
//     index: number,
//     key: keyof TableRow
//   ) => (e: React.ChangeEvent<HTMLInputElement>) => void;
//   remove: (index: number) => void;
//   isEditable: boolean;
// }

// const MemoizedTableRow = memo(
//   ({ index, row, balance, onChange, remove, isEditable }: TableRowProps) => {
//     const fields: { name: keyof TableRow; type: string }[] = [
//       { name: "date", type: "date" },
//       { name: "particulars", type: "text" },
//       { name: "expenses", type: "number" },
//       { name: "cashFromAccounting", type: "number" },
//     ];

//     return (
//       <tr
//         className={`transition-colors duration-300 ease-in-out ${
//           index % 2 === 0
//             ? "bg-gray-50 dark:bg-gray-800"
//             : "bg-white dark:bg-gray-900"
//         } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
//       >
//         {fields.map((field) => (
//           <td key={field.name} className="p-2">
//             <Field name={`tableRows[${index}].${field.name}`}>
//               {({ field: f }: FieldProps) => (
//                 <input
//                   {...f}
//                   type={field.type}
//                   onChange={onChange(index, field.name)}
//                   disabled={!isEditable}
//                   className={`w-full border p-1 text-center rounded ${
//                     isEditable
//                       ? "dark:bg-gray-dark"
//                       : "bg-gray-200 cursor-not-allowed dark:bg-gray-dark"
//                   }`}
//                 />
//               )}
//             </Field>
//           </td>
//         ))}
//         <td className="p-2">
//           <input
//             type="text"
//             value={balance}
//             readOnly
//             className="w-full border p-1 text-center rounded"
//           />
//         </td>
//         <td className="p-2 flex justify-center">
//           <Field name={`tableRows[${index}].vat_inclusive`}>
//             {({ field }: FieldProps) => (
//               <input
//                 type="checkbox"
//                 checked={field.value}
//                 onChange={onChange(index, "vat_inclusive")}
//                 disabled={!isEditable}
//                 className="checkbox border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:checked:bg-white"
//               />
//             )}
//           </Field>
//         </td>
//         {isEditable && (
//           <td className="text-center">
//             <button
//               type="button"
//               onClick={() => remove(index)}
//               className="hover:underline text-red-700 uppercase"
//             >
//               Remove
//             </button>
//           </td>
//         )}
//       </tr>
//     );
//   }
// );
// MemoizedTableRow.displayName = "MemoizedTableRow";

// ==============================
// Main Component
// ==============================

const EditLiquidation = () => {
  const pathname = usePathname();
  const id = pathname?.split("/").pop() || "";
  const queryClient = useQueryClient();

  const [isEditable, setIsEditable] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const { data: users } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: fetchUserList,
  });

  const {
    data: liquidationData,
    isLoading: isLoadings,
    error,
  } = useQuery({
    queryKey: ["liquidation", id],
    queryFn: () => fetchLiquidationDataById(id),
    enabled: !!id,
  });

  const { mutate: updatedView } = useMutation({
    mutationFn: (data: UpdateView) => updateView(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["liquidation", id] });
    },
    onError: (error) => {
      console.error("Error updating liquidation:", error);
    },
  });

  const initialValues: FormValues = useMemo(
    () => ({
      cash_requisition: liquidationData?.cash_requisition || "",
      created_by: liquidationData?.created_by || "",
      date_created: liquidationData?.date_created || "",
      project_name: liquidationData?.project_name || "",
      date: liquidationData?.date || "",
      remitted_by: liquidationData?.remitted_by?.id || 0,
      received_by: liquidationData?.received_by?.id || 0,
      // task_notes: [
      //   {
      //     order: 0,
      //     description: "",
      //     items: [{ order: 0, description: "" }],
      //   },
      // ],
      task_notes: liquidationData?.task_notes?.map((note) => ({
        order: note.order || 0,
        description: note.description || "",
        items:
          note.items?.map((item) => ({
            order: item.order || 0,
            description: item.description || "",
          })) || [],
      })) || [
        {
          order: 0,
          description: "",
          items: [{ order: 0, description: "" }],
        },
      ],

      tableRows:
        liquidationData?.liquidation_particulars?.map((item) => ({
          date: item.date || "",
          particulars: item.particulars || "",
          expenses: +item.expenses || 0,
          cashFromAccounting: +item.cash_from_accounting || 0,
          balance: +item.balance || 0,
          vat_inclusive: item.vat_inclusive || false,
        })) || [],
    }),
    [liquidationData]
  );

  // const createHandleChange = useCallback(
  //   (
  //       setFieldValue: FormikHelpers<FormValues>["setFieldValue"],
  //       values: FormValues
  //     ) =>
  //     (index: number, key: keyof TableRow) =>
  //     (e: React.ChangeEvent<HTMLInputElement>) => {
  //       const value =
  //         e.target.type === "checkbox" ? e.target.checked : e.target.value;

  //       setFieldValue(`tableRows[${index}].${key}`, value);

  //       if (["expenses", "cashFromAccounting"].includes(key)) {
  //         const expenses =
  //           key === "expenses"
  //             ? +value
  //             : +values.tableRows[index].expenses || 0;
  //         const cash =
  //           key === "cashFromAccounting"
  //             ? +value
  //             : +values.tableRows[index].cashFromAccounting || 0;
  //         setFieldValue(`tableRows[${index}].balance`, expenses - cash);
  //       }
  //     },
  //   []
  // );
  // const createHandleChange = useCallback(
  //   (
  //     setFieldValue: FormikHelpers<FormValues>["setFieldValue"],
  //     values: FormValues
  //   ) => {
  //     return (index: number, key: keyof TableRow) =>
  //       (e: React.ChangeEvent<HTMLInputElement>) => {
  //         const value =
  //           e.target.type === "checkbox" ? e.target.checked : e.target.value;

  //         setFieldValue(`tableRows.${index}.${key}`, value);

  //         if (["expenses", "cashFromAccounting"].includes(key)) {
  //           const expenses =
  //             key === "expenses"
  //               ? +value
  //               : +values.tableRows[index].expenses || 0;
  //           const cash =
  //             key === "cashFromAccounting"
  //               ? +value
  //               : +values.tableRows[index].cashFromAccounting || 0;
  //           setFieldValue(`tableRows.${index}.balance`, expenses - cash);
  //         }
  //       };
  //   },
  //   []
  // );

  // interface SubItem {
  //   order: number;
  //   description: string;
  // }

  // interface TaskNote {
  //   order: number;
  //   description: string;
  //   items: SubItem[];
  // }

  // const TaskNoteRow = React.memo(
  //   ({
  //     note,
  //     index,
  //     removeNote,
  //     pushSubItem,
  //     removeSubItem,
  //   }: {
  //     note: TaskNote;
  //     index: number;
  //     removeNote: () => void;
  //     pushSubItem: () => void;
  //     removeSubItem: (subIndex: number) => void;
  //   }) => (
  //     <div className="rounded p-3 ">
  //       {/* Main Note */}
  //       <div className="flex items-center gap-2 mb-2">
  //         <Field
  //           type="number"
  //           name={`task_notes[${index}].order`}
  //           className="dark:text-white w-16 h-8 text-sm border border-gray-300 rounded px-2"
  //           placeholder="#"
  //         />
  //         <Field
  //           type="text"
  //           name={`task_notes[${index}].description`}
  //           className="dark:text-white flex-1 h-8 text-sm border border-gray-300 rounded px-2"
  //           placeholder="Main description"
  //         />
  //         <button
  //           type="button"
  //           onClick={removeNote}
  //           className="text-xs text-red-600 hover:cursor-pointer"
  //           title="Remove note"
  //         >
  //           ✕
  //         </button>
  //       </div>

  //       {/* Sub Items */}
  //       <div className="space-y-2 pl-6">
  //         {(note.items || []).map((_, subIndex) => (
  //           <SubNoteRow
  //             key={subIndex}
  //             index={index}
  //             subIndex={subIndex}
  //             remove={() => removeSubItem(subIndex)}
  //           />
  //         ))}
  //         <button
  //           type="button"
  //           onClick={pushSubItem}
  //           className="dark:text-white hover:cursor-pointer text-xs text-blue-600 hover:underline mt-1"
  //         >
  //           + Add Subrow
  //         </button>
  //       </div>
  //     </div>
  //   )
  // );
  // TaskNoteRow.displayName = "TaskNoteRow";
  // const SubNoteRow = React.memo(
  //   ({
  //     index,
  //     subIndex,
  //     remove,
  //   }: {
  //     index: number;
  //     subIndex: number;
  //     remove: () => void;
  //   }) => (
  //     <div className="flex items-center gap-2">
  //       <Field
  //         type="number"
  //         name={`task_notes[${index}].items[${subIndex}].order`}
  //         className="dark:text-white w-16 h-8 text-sm border border-gray-300 rounded px-2"
  //         placeholder="#"
  //       />
  //       <Field
  //         type="text"
  //         name={`task_notes[${index}].items[${subIndex}].description`}
  //         className="dark:text-white  flex-1 h-8 text-sm border border-gray-300 rounded px-2"
  //         placeholder="Sub description"
  //       />
  //       <button
  //         type="button"
  //         onClick={remove}
  //         className="text-xs text-red-600 hover:cursor-pointer"
  //         title="Remove sub-item"
  //       >
  //         ✕
  //       </button>
  //     </div>
  //   )
  // );
  // SubNoteRow.displayName = "SubNoteRow";
  const memoizedUsers = useMemo(() => users || [], [users]);

  if (isLoadings) return <LoadingSpinner />;
  if (error) return <NotFound />;

  return (
    <>
      <>
        {showSuccess && (
          <div
            role="alert"
            className={`alert alert-success transition-opacity duration-500 ${
              isLoading ? "opacity-100" : "opacity-100"
            } mb-2 fixed top-5 right-5 shadow-lg z-50 w-fit`}
          >
            {isLoading ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 shrink-0 stroke-current"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
            <span>{isLoading ? "Updating..." : "Updated successfully!"}</span>
          </div>
        )}
      </>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        onSubmit={async (values) => {
          try {
            setIsLoading(true);
            const payload = {
              ...values,
              liquidation_particulars: values.tableRows.map((row) => ({
                date: row.date,
                particulars: row.particulars,
                expenses: Number(row.expenses) || 0,
                cash_from_accounting: Number(row.cashFromAccounting) || 0,
                balance: Number(row.balance) || 0,
                vat_inclusive: row.vat_inclusive,
              })),
            };
            await updatedView(payload);
            setShowSuccess(true);
            setTimeout(() => {
              setIsLoading(false);
              window.location.href = "/erp-v2/liquidation-request/";
            }, 2000);
          } catch (e) {
            console.error("Submit failed", e);
          }
        }}
      >
        {({ values }) => {
          // const onChange = useMemo(
          //   () => createHandleChange(setFieldValue, values),
          //   [createHandleChange, setFieldValue, values]
          // );
          // const deferredRows = useDeferredValue(values.tableRows);
          // const balanceMap = useMemo(
          //   () =>
          //     deferredRows.map((row) =>
          //       (row.expenses - row.cashFromAccounting).toFixed(2)
          //     ),
          //   [deferredRows]
          // );
          // const memoizedUsers = useMemo(() => users || [], [users]);
          // const onChange = createHandleChange(setFieldValue, values);
          // const balanceMap = values.tableRows.map((row) =>
          //   (row.expenses - row.cashFromAccounting).toFixed(2)
          // );
          // const memoizedUsers = users || [];
          return (
            <Form className="py-4 uppercase space-y-4">
              <div className="flex gap-2">
                <Link className="btn text-black" href="/erp-v2/liquidation/">
                  Back
                </Link>
                <button
                  type="button"
                  onClick={() => setIsEditable((p) => !p)}
                  className="btn uppercase"
                >
                  {isEditable ? "Cancel" : "Edit"}
                </button>
              </div>

              <div className="flex space-x-6">
                <div className="w-1/3">
                  <Image
                    src={liquidationData?.photos?.photo || Images}
                    alt="Project"
                    width={50}
                    height={50}
                    className="w-full h-auto rounded-md"
                  />
                </div>
                <div className="w-2/3 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  {["project_name", "date", "remitted_by", "received_by"].map(
                    (field) => (
                      <div key={field}>
                        <label className="block mb-1 font-bold capitalize dark:text-white text-sm  text-gray-700 ">
                          {field.replace("_", " ")}
                        </label>
                        {field.includes("by") ? (
                          <Field
                            as="select"
                            name={field}
                            disabled={!isEditable}
                            className={`w-full border border-gray-200  text-center p-1 rounded dark:text-white ${
                              !isEditable && "bg-gray-200 dark:bg-gray-dark"
                            }`}
                          >
                            <option value="">Select {field}</option>
                            {memoizedUsers.map((user) => (
                              <option key={user.id} value={user.id}>
                                {user.full_name}
                              </option>
                            ))}
                          </Field>
                        ) : (
                          <Field
                            type={field === "date" ? "date" : "text"}
                            name={field}
                            disabled={!isEditable}
                            className={`w-full border border-gray-200  text-center p-1 rounded dark:text-white ${
                              !isEditable && "bg-gray-200 dark:bg-gray-dark"
                            }`}
                          />
                        )}
                      </div>
                    )
                  )}
                </div>
              </div>

              <FieldArray name="tableRows">
                {({ remove, push }) => (
                  <>
                    {isEditable && (
                      <button
                        type="button"
                        onClick={() =>
                          push({
                            date: "",
                            particulars: "",
                            expenses: 0,
                            cashFromAccounting: 0,
                            balance: 0,
                            vat_inclusive: false,
                          })
                        }
                        className="btn bg-white mt-4 mb-1 text-black uppercase"
                      >
                        Add Row
                      </button>
                    )}
                    <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
                      <table
                        style={{ width: "100%" }}
                        className="table  table-xs w-full border border-gray-200 rounded-lg shadow-lg"
                      >
                        <thead className="bg-white text-black  border-b-gray-400">
                          <tr className="text-sm font-medium text-center uppercase">
                            <th>Date</th>
                            <th>Particulars</th>
                            <th>Expenses</th>
                            <th>Cash From Accounting</th>
                            <th>Balance</th>
                            <th>VAT Inc</th>
                            {isEditable && <th>Action</th>}
                          </tr>
                        </thead>
                        <tbody>
                          {/* {deferredRows.map((row, index) => (
                          <MemoizedTableRows
                            key={`${row.date}-${index}`}
                            index={index}
                            row={row}
                            // balance={balanceMap[index]}
                            // onChange={onChange}
                            remove={remove}
                            isEditable={isEditable}
                          />
                        ))} */}
                          {values.tableRows.map((row, index) => (
                            <MemoizedTableRows
                              key={`${index}-${row.date}`}
                              index={index}
                              row={row}
                              remove={remove}
                              isEditable={isEditable}
                            />
                          ))}
                          {/* {values.tableRows.map((row, index) => (
                          <MemoizedTableRows
                            key={`${row.date}-${index}`}
                            index={index}
                            row={row}
                            // balance={balanceMap[index]}
                            onChange={onChange}
                            remove={remove}
                            isEditable={isEditable}
                          />
                        ))} */}
                        </tbody>
                      </table>
                    </div>
                    <TotalsSummary />
                  </>
                )}
              </FieldArray>
              <FieldArray name="task_notes">
                {(noteHelpers) => (
                  <TaskNotesList values={values} noteHelpers={noteHelpers} />
                )}
              </FieldArray>

              <div className="modal-action">
                <Link className="btn text-black" href="/erp-v2/liquidation/">
                  Back
                </Link>
                <button type="submit" className="btn uppercase">
                  Submit
                </button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </>
  );
};

export default EditLiquidation;
