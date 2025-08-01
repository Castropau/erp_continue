import React from "react";
import { FastField } from "formik";

type ChequeItemRowProps = {
  index: number;
  remove: (index: number) => void;
};

const ChequeItemRow: React.FC<ChequeItemRowProps> = React.memo(
  ({ index, remove }) => (
    <tr
      className={`transition-colors duration-300 ease-in-out ${
        index % 2 === 0
          ? "bg-gray-50 dark:bg-gray-800"
          : "bg-white dark:bg-gray-900"
      } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
    >
      {[
        "serial_no",
        "date_purchase",
        "description",
        "amount",
        "cheque_no",
        "remark",
      ].map((field) => (
        <td className="p-2" key={field}>
          <FastField
            name={`cheque_requisition_items[${index}].${field}`}
            className="w-full border border-gray-200 text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
            placeholder={field.replace("_", " ")}
          />
        </td>
      ))}
      <td className="text-xs flex gap-2 justify-center">
        <button
          type="button"
          onClick={() => remove(index)}
          className="hover:underline hover:cursor-pointer flex justify-center gap-1 text-red-700 px-3 py-1.5 text-xs transition duration-200 uppercase dark:text-white"
        >
          Remove
        </button>
      </td>
    </tr>
  )
);
ChequeItemRow.displayName = "ChequeItemRow"; // ✅ Add this line

export default ChequeItemRow;
