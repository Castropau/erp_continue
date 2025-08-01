// interface MemoRowProps {
//   index: number;
//   row: TableRow;
//   calculatedBalance: string;
//   onChange: (
//     index: number,
//     key: keyof TableRow
//   ) => (e: React.ChangeEvent<HTMLInputElement>) => void;
//   remove: (index: number) => void;
//   isEditable: boolean;
// }

// const MemoizedTableRow = React.memo(
//   ({
//     index,
//     row,
//     calculatedBalance,
//     onChange,
//     remove,
//     isEditable,
//   }: MemoRowProps) => {
//     const fields: { name: keyof TableRow; type: string }[] = [
//       { name: "date", type: "date" },
//       { name: "particulars", type: "text" },
//       { name: "expenses", type: "number" },
//       { name: "cashFromAccounting", type: "number" },
//     ];

//     return (
//       <tr className="text-center text-sm dark:text-white">
//         {fields.map((field) => (
//           <td key={field.name} className="p-2">
//             <FastField
//               name={`tableRows[${index}].${field.name}`}
//               type={field.type}
//               value={row[field.name]}
//               onChange={onChange(index, field.name)}
//               className={`${
//                 isEditable
//                   ? "dark:bg-gray-dark"
//                   : "bg-gray-200 cursor-not-allowed dark:bg-gray-dark"
//               } w-full border border-gray-200 text-center p-1 rounded`}
//               disabled={!isEditable}
//             />
//           </td>
//         ))}
//         <td className="p-2">
//           <input
//             type="text"
//             value={calculatedBalance}
//             readOnly
//             className="w-full border border-gray-200 text-center p-1 rounded"
//           />
//         </td>
//         <td className="p-2 flex justify-center">
//           <input
//             type="checkbox"
//             checked={row.vat_inclusive}
//             onChange={onChange(index, "vat_inclusive")}
//             className="checkbox border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:checked:bg-white"
//             disabled={!isEditable}
//           />
//         </td>
//         {isEditable && (
//           <td className="text-center">
//             <button
//               type="button"
//               onClick={() => remove(index)}
//               className="hover:underline hover:cursor-pointer uppercase text-red-700"
//             >
//               Remove
//             </button>
//           </td>
//         )}
//       </tr>
//     );
//   }
// );
