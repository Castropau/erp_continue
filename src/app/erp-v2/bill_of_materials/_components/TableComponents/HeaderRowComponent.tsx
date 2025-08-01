import React, { useDeferredValue } from "react";
interface DeviceRow {
  item: string;
  description: string;
  quantity: number;
  unit_of_measurement: string;
  srp: number;
  total_amount: string;
  amount: number;
}
interface HeaderRowProps {
  row: DeviceRow;
  headerIndex: number;
  rowIndex: number;
  updateRow: (
    headerIndex: number,
    rowIndex: number,
    field: keyof DeviceRow,
    value: string
  ) => void;
  removeRow: (headerIndex: number, rowIndex: number) => void;
}

const HeaderRowComponent = ({
  row,
  headerIndex,
  rowIndex,
  updateRow,
  removeRow,
}: HeaderRowProps) => {
  const deferredRow = useDeferredValue(row);

  return (
    <tr className="transition-colors duration-300 ease-in-out hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white">
      {["item", "description", "quantity", "unit_of_measurement", "srp"].map(
        (field) => (
          <td key={field}>
            <input
              type={field === "quantity" || field === "srp" ? "number" : "text"}
              value={deferredRow[field as keyof DeviceRow]}
              onChange={(e) =>
                updateRow(
                  headerIndex,
                  rowIndex,
                  field as keyof DeviceRow,
                  e.target.value
                )
              }
              className="w-full p-2 text-center rounded-md dark:placeholder:text-white placeholder:text-black border"
            />
          </td>
        )
      )}
      <td className="p-2 flex justify-center">
        <button
          type="button"
          className="text-red-700 hover:underline text-[10px] uppercase dark:text-white"
          onClick={() => removeRow(headerIndex, rowIndex)}
        >
          Remove
        </button>
      </td>
    </tr>
  );
};

export default React.memo(HeaderRowComponent);
