// import React, { memo } from "react";
// import { FastField, FieldArrayRenderProps, FieldProps } from "formik";

// // Type definition for each table row's data
// export interface TableRowData {
//   item: string;
//   description: string;
//   unit_price: number;
//   quantity: number;
// }

// // Props passed into the TableRow component
// export interface TableRowProps {
//   index: number;
//   isEditMode: boolean;
//   arrayHelpers: FieldArrayRenderProps;
//   row: TableRowData;
// }

// const TableRow: React.FC<TableRowProps> = memo(
//   ({ index, isEditMode, arrayHelpers, row }) => {
//     const total = (row.unit_price || 0) * (row.quantity || 0);

//     return (
//       <tr
//         className={`transition-colors duration-300 ease-in-out ${
//           index % 2 === 0
//             ? "bg-gray-50 dark:bg-gray-800"
//             : "bg-white dark:bg-gray-900"
//         } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
//       >
//         {/* Item */}
//         <td className="p-2">
//           <FastField name={`tableRows[${index}].item`}>
//             {({ field }: FieldProps) => (
//               <input
//                 {...field}
//                 type="text"
//                 disabled={!isEditMode}
//                 className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
//               />
//             )}
//           </FastField>
//         </td>

//         {/* Description */}
//         <td className="p-2">
//           <FastField name={`tableRows[${index}].description`}>
//             {({ field }: FieldProps) => (
//               <input
//                 {...field}
//                 type="text"
//                 disabled={!isEditMode}
//                 className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
//               />
//             )}
//           </FastField>
//         </td>

//         {/* Unit Price */}
//         <td className="p-2">
//           <FastField name={`tableRows[${index}].unit_price`}>
//             {({ field, form }: FieldProps<number>) => (
//               <input
//                 {...field}
//                 type="number"
//                 disabled={!isEditMode}
//                 className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
//                 onChange={(e) => {
//                   const val = parseFloat(e.target.value) || 0;
//                   form.setFieldValue(field.name, val);
//                 }}
//               />
//             )}
//           </FastField>
//         </td>

//         {/* Quantity */}
//         <td className="p-2">
//           <FastField name={`tableRows[${index}].quantity`}>
//             {({ field, form }: FieldProps<number>) => (
//               <input
//                 {...field}
//                 type="number"
//                 disabled={!isEditMode}
//                 className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
//                 onChange={(e) => {
//                   const val = parseFloat(e.target.value) || 0;
//                   form.setFieldValue(field.name, val);
//                 }}
//               />
//             )}
//           </FastField>
//         </td>

//         {/* Total */}
//         <td className="p-2">
//           <input
//             type="number"
//             value={total}
//             readOnly
//             className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white bg-gray-100 dark:bg-gray-900"
//           />
//         </td>

//         {/* Remove Button */}
//         {isEditMode && (
//           <td className="p-2">
//             <div className="flex justify-center">
//               <button
//                 type="button"
//                 onClick={() => arrayHelpers.remove(index)}
//                 className="text-xs text-red-700 hover:cursor-pointer hover:underline uppercase dark:text-white"
//               >
//                 Remove
//               </button>
//             </div>
//           </td>
//         )}
//       </tr>
//     );
//   }
// );

// export default TableRow;
