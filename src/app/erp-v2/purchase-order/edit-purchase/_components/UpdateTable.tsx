// import React from "react";
// import { Field } from "formik";

// const TableRow = React.memo(
//   ({ index, row, isEditMode, setFieldValue, values, removeRow }: any) => {
//     const handleChange = (
//       e: React.ChangeEvent<HTMLInputElement>,
//       field: "unit_price" | "quantity"
//     ) => {
//       const val = parseFloat(e.target.value) || 0;
//       const otherVal =
//         field === "unit_price"
//           ? values.tableRows[index].quantity
//           : values.tableRows[index].unit_price;
//       const total = field === "unit_price" ? val * otherVal : otherVal * val;

//       setFieldValue(`tableRows[${index}].${field}`, val);
//       setFieldValue(`tableRows[${index}].total`, total);
//     };

//     return (
//       <tr key={index}>
//         <td>
//           <Field
//             type="text"
//             name={`tableRows[${index}].item`}
//             disabled={!isEditMode}
//           />
//         </td>
//         <td>
//           <Field
//             type="text"
//             name={`tableRows[${index}].description`}
//             disabled={!isEditMode}
//           />
//         </td>
//         <td>
//           <Field
//             type="number"
//             name={`tableRows[${index}].unit_price`}
//             onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
//               handleChange(e, "unit_price")
//             }
//             disabled={!isEditMode}
//           />
//         </td>
//         <td>
//           <Field
//             type="number"
//             name={`tableRows[${index}].quantity`}
//             onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
//               handleChange(e, "quantity")
//             }
//             disabled={!isEditMode}
//           />
//         </td>
//         <td>
//           <Field type="number" name={`tableRows[${index}].total`} readOnly />
//         </td>
//         {isEditMode && (
//           <td>
//             <button type="button" onClick={() => removeRow(index)}>
//               Remove
//             </button>
//           </td>
//         )}
//       </tr>
//     );
//   }
// );

// export default TableRow;
// components/MemoizedRow.tsx
import { FastField, FieldProps } from "formik";
import React from "react";

interface RowProps {
  index: number;
  isEditMode: boolean;
  remove: (index: number) => void;
  setFieldValue: (field: string, value: string | number) => void;
  quantity: number;
  unit_price: number;
}

const TableRow: React.FC<RowProps> = ({
  index,
  isEditMode,
  remove,
  setFieldValue,
  quantity,
  unit_price,
}) => {
  return (
    <tr
      className={`transition-colors duration-300 ease-in-out ${
        index % 2 === 0
          ? "bg-gray-50 dark:bg-gray-800"
          : "bg-white dark:bg-gray-900"
      } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
    >
      {/* # ITEM */}
      <td className="p-2 text-center text-xs">{index + 1}</td>

      {/* Description */}
      <td className="p-2">
        <FastField name={`tableRows[${index}].description`}>
          {({ field }: FieldProps) => (
            <input
              {...field}
              type="text"
              disabled={!isEditMode}
              className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
            />
          )}
        </FastField>
      </td>

      {/* Unit Price */}
      <td className="p-2">
        <FastField name={`tableRows[${index}].unit_price`}>
          {({ field }: FieldProps<number>) => (
            <input
              {...field}
              type="number"
              disabled={!isEditMode}
              className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
              onChange={(e) => {
                const val = parseFloat(e.target.value) || 0;
                setFieldValue(`tableRows[${index}].unit_price`, val);
                setFieldValue(`tableRows[${index}].total`, val * quantity);
              }}
            />
          )}
        </FastField>
      </td>

      {/* Quantity */}
      <td className="p-2">
        <FastField name={`tableRows[${index}].quantity`}>
          {({ field }: FieldProps<number>) => (
            <input
              {...field}
              type="number"
              className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
              onChange={(e) => {
                const val = parseFloat(e.target.value) || 0;
                setFieldValue(`tableRows[${index}].quantity`, val);
                setFieldValue(`tableRows[${index}].total`, val * unit_price);
              }}
            />
          )}
        </FastField>
      </td>

      {/* Total */}
      <td className="p-2 text-center">
        <FastField name={`tableRows[${index}].total`}>
          {({ field }: FieldProps<number>) => (
            <input
              {...field}
              readOnly
              type="number"
              className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
            />
          )}
        </FastField>
      </td>

      {/* Action */}
      {isEditMode && (
        <td className="p-2">
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => remove(index)}
              className="text-xs text-red-700 hover:cursor-pointer hover:underline uppercase dark:text-white"
            >
              Remove
            </button>
          </div>
        </td>
      )}
    </tr>
  );
};

export const MemoizedRow = React.memo(TableRow);

//
