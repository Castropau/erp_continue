import { FastField, FieldProps } from "formik";
import React, { useMemo } from "react";

interface TableRowProps {
  index: number;
  item: {
    item: string;
    expenses: number;
    cashFromAccounting: number;
    date: string;
    vatIncluded: boolean;
  };
  remove: (index: number) => void;
}

const Table: React.FC<TableRowProps> = ({ index, item, remove }) => {
  // Calculate balance using useMemo to avoid recalculating on unrelated re-renders
  const balance = useMemo(() => {
    const expenses = Number(item.expenses || 0);
    const cash = Number(item.cashFromAccounting || 0);
    return expenses - cash;
  }, [item.expenses, item.cashFromAccounting]);

  return (
    <tr>
      <td className="p-2">
        <FastField name={`tableRows[${index}].date`}>
          {({ field }: FieldProps) => (
            <input
              {...field}
              type="date"
              className="w-full border border-gray-200 text-center p-1 rounded"
            />
          )}
        </FastField>
      </td>

      <td className="p-2">
        <FastField name={`tableRows[${index}].item`}>
          {({ field }: FieldProps) => (
            <input
              {...field}
              className="w-full border border-gray-200 text-center p-1 rounded"
            />
          )}
        </FastField>
      </td>

      <td className="p-2">
        <FastField name={`tableRows[${index}].expenses`}>
          {({ field }: FieldProps) => (
            <input
              {...field}
              type="number"
              className="w-full border border-gray-200 text-center p-1 rounded"
            />
          )}
        </FastField>
      </td>

      <td className="p-2">
        <FastField name={`tableRows[${index}].cashFromAccounting`}>
          {({ field }: FieldProps) => (
            <input
              {...field}
              type="number"
              className="w-full border border-gray-200 text-center p-1 rounded"
            />
          )}
        </FastField>
      </td>

      <td className="p-2">
        {/* Readonly balance field calculated with useMemo */}
        <input
          value={balance}
          readOnly
          className="w-full border border-gray-200 text-center p-1 rounded bg-gray-100"
        />
      </td>

      <td className="p-2 text-center">
        <FastField name={`tableRows[${index}].vatIncluded`}>
          {({ field }: FieldProps) => (
            <input
              {...field}
              type="checkbox"
              className="checkbox border border-black"
            />
          )}
        </FastField>
      </td>

      <td className="p-2 flex justify-center">
        <button
          type="button"
          onClick={() => remove(index)}
          className="hover:underline hover:cursor-pointer flex items-center gap-1 text-red-800 px-3 py-1.5 text-xs uppercase"
        >
          Remove
        </button>
      </td>
    </tr>
  );
};

export default React.memo(Table);
