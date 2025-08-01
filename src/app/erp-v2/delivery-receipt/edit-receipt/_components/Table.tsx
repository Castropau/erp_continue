import { FastField, FieldProps } from "formik";
import React from "react";

interface RowProps {
  index: number;
  isEditable: boolean;
  remove: (index: number) => void;
}

export const Row: React.FC<RowProps> = ({ index, isEditable, remove }) => {
  return (
    <tr
      className={`transition-colors duration-300 ease-in-out ${
        index % 2 === 0
          ? "bg-gray-50 dark:bg-gray-800"
          : "bg-white dark:bg-gray-900"
      } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
    >
      <td className="text-xs text-center px-4 py-2">{index + 1}</td>

      <td className="text-xs text-center px-4 py-2">
        {isEditable ? (
          <FastField
            name={`items[${index}].quantity`}
            type="number"
            className="w-full px-2 py-1 border rounded text-center text-xs bg-white dark:bg-gray-700 dark:text-white"
          />
        ) : (
          <FastField name={`items[${index}].quantity`}>
            {({ field }: FieldProps<number>) => <span>{field.value}</span>}
          </FastField>
        )}
      </td>

      <td className="text-xs text-center px-4 py-2">
        {isEditable ? (
          <FastField
            name={`items[${index}].description`}
            type="text"
            className="w-full px-2 py-1 border rounded text-xs bg-white dark:bg-gray-700 dark:text-white"
          />
        ) : (
          <FastField name={`items[${index}].description`}>
            {({ field }: FieldProps<string>) => <span>{field.value}</span>}
          </FastField>
        )}
      </td>

      {isEditable && (
        <td className="text-xs text-center px-4 py-2">
          <button
            type="button"
            onClick={() => remove(index)}
            className="text-red-600 hover:underline hover:cursor-pointer text-xs uppercase dark:text-white"
          >
            Remove
          </button>
        </td>
      )}
    </tr>
  );
};

export const MemoizedRow = React.memo(Row);
