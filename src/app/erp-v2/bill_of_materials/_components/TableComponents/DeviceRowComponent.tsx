import React, { memo, useCallback } from "react";
interface DeviceRoww2 {
  // subrows: any;
  amount: string;
  item: string;
  description: string;
  quantity: number;
  unit_of_measurement: string;
  //   amount: string;
  srp: number;
  total_amount: number;
}
interface DeviceRowProps {
  row: DeviceRoww2;
  index: number;
  update: (
    index: number,
    field: keyof DeviceRoww2,
    value: string | number
  ) => void;
  remove: (index: number) => void;
}

const Row = ({ row, index, update, remove }: DeviceRowProps) => {
  const handleChange = useCallback(
    (field: keyof DeviceRoww2, value: string | number) => {
      update(index, field, value);
    },
    [index, update]
  );

  const updateAndRecalculate = (field: "quantity" | "srp", value: number) => {
    const updatedRow = { ...row, [field]: value };
    updatedRow.total_amount = updatedRow.quantity * updatedRow.srp;
    update(index, "quantity", updatedRow.quantity);
    update(index, "srp", updatedRow.srp);
    update(index, "total_amount", updatedRow.total_amount);
  };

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
          value={row.item}
          onChange={(e) => handleChange("item", e.target.value)}
          className="w-full border p-1 rounded dark:text-white"
        />
      </td>
      <td>
        <input
          value={row.description}
          onChange={(e) => handleChange("description", e.target.value)}
          className="w-full border p-1 rounded dark:text-white"
        />
      </td>
      <td>
        <input
          type="number"
          value={row.quantity}
          onChange={(e) =>
            updateAndRecalculate("quantity", parseFloat(e.target.value))
          }
          className="w-full border p-1 rounded dark:text-white"
        />
      </td>
      <td>
        <input
          value={row.unit_of_measurement}
          onChange={(e) => handleChange("unit_of_measurement", e.target.value)}
          className="w-full border p-1 rounded dark:text-white"
        />
      </td>
      <td>
        <input
          type="number"
          value={row.srp}
          onChange={(e) =>
            updateAndRecalculate("srp", parseFloat(e.target.value))
          }
          className="w-full border p-1 rounded dark:text-white"
        />
      </td>
      <td>
        <input
          readOnly
          value={row.total_amount}
          className="w-full border bg-gray-100 p-1 rounded dark:bg-gray-dark dark:text-white"
        />
      </td>
      <td>
        <button
          onClick={() => remove(index)}
          className="text-red-700 hover:underline text-xs uppercase dark:text-white"
        >
          Remove
        </button>
      </td>
    </tr>
  );
};

export default memo(Row);
