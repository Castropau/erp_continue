import React, { memo, useMemo, useState, useEffect } from "react";
import { useFormikContext } from "formik";

interface TableRow {
  date: string;
  particulars: string;
  expenses: number;
  cashFromAccounting: number;
  balance: number;
  vat_inclusive: boolean;
}

interface TableRowProps {
  index: number;
  row: TableRow;
  isEditable: boolean;
  remove: (index: number) => void;
}

const TableRowComponent = ({
  index,
  row,
  isEditable,
  remove,
}: TableRowProps) => {
  const { setFieldValue } = useFormikContext<{ tableRows: TableRow[] }>();

  // ✅ Local state for inputs
  const [localRow, setLocalRow] = useState<TableRow>(row);

  // ✅ Sync to Formik when local state changes (debounced effect)
  useEffect(() => {
    const timer = setTimeout(() => {
      const updated = {
        ...localRow,
        balance:
          Number(localRow.expenses || 0) -
          Number(localRow.cashFromAccounting || 0),
      };
      setFieldValue(`tableRows.${index}`, updated);
    }, 200); // debounce 200ms

    return () => clearTimeout(timer);
  }, [localRow, index, setFieldValue]);

  const handleChange = (
    key: keyof TableRow,
    value: string | number | boolean
  ) => {
    setLocalRow((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const balance = useMemo(() => {
    return (
      (Number(localRow.expenses) || 0) -
      (Number(localRow.cashFromAccounting) || 0)
    ).toFixed(2);
  }, [localRow.expenses, localRow.cashFromAccounting]);

  return (
    <tr
      className={`transition-colors duration-300 ease-in-out ${
        index % 2 === 0
          ? "bg-gray-50 dark:bg-gray-800"
          : "bg-white dark:bg-gray-900"
      } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
    >
      <td>
        <input
          type="date"
          className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
          disabled={!isEditable}
          value={localRow.date}
          onChange={(e) => handleChange("date", e.target.value)}
        />
      </td>
      <td>
        <input
          type="text"
          className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
          disabled={!isEditable}
          value={localRow.particulars}
          onChange={(e) => handleChange("particulars", e.target.value)}
        />
      </td>
      <td>
        <input
          type="number"
          className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
          disabled={!isEditable}
          value={localRow.expenses}
          onChange={(e) =>
            handleChange("expenses", Number(e.target.value || 0))
          }
        />
      </td>
      <td>
        <input
          type="number"
          className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
          disabled={!isEditable}
          value={localRow.cashFromAccounting}
          onChange={(e) =>
            handleChange("cashFromAccounting", Number(e.target.value || 0))
          }
        />
      </td>
      <td>
        <input
          type="text"
          readOnly
          className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
          value={balance}
        />
      </td>
      <td className="text-center">
        <input
          type="checkbox"
          className="checkbox dark:text-white dark:border-white"
          disabled={!isEditable}
          checked={localRow.vat_inclusive}
          onChange={(e) => handleChange("vat_inclusive", e.target.checked)}
        />
      </td>
      {isEditable && (
        <td className="flex justify-center">
          <button
            type="button"
            className="text-red-500 uppercase text-sm hover:cursor-pointer hover:underline"
            onClick={() => remove(index)}
          >
            Remove
          </button>
        </td>
      )}
    </tr>
  );
};

const areEqual = (prev: TableRowProps, next: TableRowProps) =>
  prev.index === next.index &&
  prev.isEditable === next.isEditable &&
  prev.remove === next.remove &&
  prev.row.date === next.row.date &&
  prev.row.particulars === next.row.particulars &&
  prev.row.expenses === next.row.expenses &&
  prev.row.cashFromAccounting === next.row.cashFromAccounting &&
  prev.row.vat_inclusive === next.row.vat_inclusive;

export default memo(TableRowComponent, areEqual);
