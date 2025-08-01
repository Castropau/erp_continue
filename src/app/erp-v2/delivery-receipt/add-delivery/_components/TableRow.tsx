// import React, { useCallback, useEffect, useRef } from "react";

// // Row data structure
// interface RowData {
//   no: number;
//   quantity: string;
//   description: string;
// }

// // Props for the TableRow component
// interface TableRowProps {
//   row: RowData;
//   index: number;
//   onQuantityChange: (index: number, value: string) => void;
//   onDescriptionChange: (index: number, value: string) => void;
//   onRemove: (index: number) => void;
// }

// // Generic debounce function type
// function debounce<T extends (...args: any[]) => void>(fn: T, delay: number): T {
//   let timer: ReturnType<typeof setTimeout>;
//   return ((...args: Parameters<T>) => {
//     clearTimeout(timer);
//     timer = setTimeout(() => fn(...args), delay);
//   }) as T;
// }

// export const TableRow: React.FC<TableRowProps> = React.memo(
//   ({ row, index, onQuantityChange, onDescriptionChange, onRemove }) => {
//     const quantityRef = useRef<string>(row.quantity);
//     const descriptionRef = useRef<string>(row.description);
//     TableRow.displayName = "TableRow"; // ✅ Add this line

//     useEffect(() => {
//       quantityRef.current = row.quantity;
//       descriptionRef.current = row.description;
//     }, [row.quantity, row.description]);

//     const debouncedQuantityChange = useCallback(
//       debounce((val: string) => onQuantityChange(index, val), 300),
//       [index, onQuantityChange]
//     );

//     const debouncedDescriptionChange = useCallback(
//       debounce((val: string) => onDescriptionChange(index, val), 300),
//       [index, onDescriptionChange]
//     );

//     return (
//       <tr
//         className={`transition-colors duration-300 ease-in-out ${
//           index % 2 === 0
//             ? "bg-gray-50 dark:bg-gray-800"
//             : "bg-white dark:bg-gray-900"
//         } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
//       >
//         <td className="text-center px-4 py-2">{row.no}</td>
//         <td className="px-4 py-2">
//           <input
//             type="number"
//             defaultValue={row.quantity}
//             onChange={(e) => {
//               quantityRef.current = e.target.value;
//               debouncedQuantityChange(e.target.value);
//             }}
//             className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
//           />
//         </td>
//         <td className="px-4 py-2">
//           <input
//             type="text"
//             defaultValue={row.description}
//             onChange={(e) => {
//               descriptionRef.current = e.target.value;
//               debouncedDescriptionChange(e.target.value);
//             }}
//             className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
//           />
//         </td>
//         <td className="px-4 py-2">
//           <div className="flex justify-center">
//             <button
//               type="button"
//               onClick={() => onRemove(index)}
//               className="text-xs text-red-700 hover:cursor-pointer hover:underline uppercase dark:text-white"
//             >
//               Remove
//             </button>
//           </div>
//         </td>
//       </tr>
//     );
//   }
// );
import React, { useEffect, useRef } from "react";

// Define the shape of a single row
export interface RowData {
  no: number;
  quantity: string;
  description: string;
}

// Define the props for the TableRow component
export interface TableRowProps {
  row: RowData;
  index: number;
  onQuantityChange: (index: number, value: string) => void;
  onDescriptionChange: (index: number, value: string) => void;
  onRemove: (index: number) => void;
}

// Generic debounce function without using 'any'
// function debounce<F extends (...args: Parameters<F>) => void>(
//   fn: F,
//   delay: number
// ): (...args: Parameters<F>) => void {
//   let timer: ReturnType<typeof setTimeout>;
//   return (...args: Parameters<F>) => {
//     clearTimeout(timer);
//     timer = setTimeout(() => fn(...args), delay);
//   };
// }

// Component definition
export const TableRow: React.FC<TableRowProps> = React.memo(
  ({ row, index, onRemove }) => {
    const quantityRef = useRef<string>(row.quantity);
    const descriptionRef = useRef<string>(row.description);

    useEffect(() => {
      quantityRef.current = row.quantity;
      descriptionRef.current = row.description;
    }, [row.quantity, row.description]);

    // const debouncedQuantityChange = useCallback(
    //   debounce((val: string) => onQuantityChange(index, val), 300),
    //   [index, onQuantityChange]
    // );

    // const debouncedDescriptionChange = useCallback(
    //   debounce((val: string) => onDescriptionChange(index, val), 300),
    //   [index, onDescriptionChange]
    // );

    return (
      <tr
        className={`transition-colors duration-300 ease-in-out ${
          index % 2 === 0
            ? "bg-gray-50 dark:bg-gray-800"
            : "bg-white dark:bg-gray-900"
        } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
      >
        <td className="text-center px-4 py-2">{row.no}</td>
        <td className="px-4 py-2">
          <input
            type="number"
            defaultValue={row.quantity}
            onChange={(e) => {
              quantityRef.current = e.target.value;
              // debouncedQuantityChange(e.target.value);
            }}
            className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
          />
        </td>
        <td className="px-4 py-2">
          <input
            type="text"
            defaultValue={row.description}
            onChange={(e) => {
              descriptionRef.current = e.target.value;
              // debouncedDescriptionChange(e.target.value);
            }}
            className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
          />
        </td>
        <td className="px-4 py-2">
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => onRemove(index)}
              className="text-xs text-red-700 hover:cursor-pointer hover:underline uppercase dark:text-white"
            >
              Remove
            </button>
          </div>
        </td>
      </tr>
    );
  }
);

TableRow.displayName = "TableRow";
