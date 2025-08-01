import React, { useEffect, useRef, useState } from "react";
import { DeviceRow } from "./DeviceTable1";
// import { useDebouncedCallback } from "./bounce";

interface Props {
  row: DeviceRow;
  index: number;
  onUpdate: (index: number, key: keyof DeviceRow, value: string) => void;
  onRemove: (index: number) => void;
  style?: React.CSSProperties;
}

const HeaderTables: React.FC<Props> = ({
  row,
  index,
  onUpdate,
  onRemove,
  style,
}) => {
  const [localRow, setLocalRow] = useState<DeviceRow>(row);

  // Keep local state in sync if parent row changes (e.g. reset)
  //   useEffect(() => {
  //     setLocalRow(row);
  //   }, [row]);

  // Debounced update to parent
  //   const debouncedUpdate = useDebouncedCallback(
  //     (key: keyof DeviceRow, value: string) => {
  //       onUpdate(index, key, value);
  //     },
  //     300
  //   );
  useEffect(() => {
    if (
      row.item !== localRow.item ||
      row.description !== localRow.description ||
      row.quantity !== localRow.quantity ||
      row.unit_of_measurement !== localRow.unit_of_measurement ||
      row.srp !== localRow.srp
    ) {
      setLocalRow(row);
    }
  }, [row]);

  const debouncedUpdateRef = useRef<NodeJS.Timeout | null>(null);
  const notifyParent = (key: keyof DeviceRow, value: string) => {
    if (debouncedUpdateRef.current) clearTimeout(debouncedUpdateRef.current);
    debouncedUpdateRef.current = setTimeout(() => {
      onUpdate(index, key, value);

      if (key === "quantity" || key === "srp") {
        const quantityNum =
          key === "quantity" ? Number(value) : Number(localRow.quantity);
        const srpNum = key === "srp" ? Number(value) : Number(localRow.srp);
        if (!isNaN(quantityNum) && !isNaN(srpNum)) {
          onUpdate(index, "total_amount", (quantityNum * srpNum).toFixed(2));
        }
      }
    }, 9000000);
  };

  const handleChange =
    (key: keyof DeviceRow) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setLocalRow((prev) => ({ ...prev, [key]: value }));
      notifyParent(key, value);
    };

  const handleBlur = (key: keyof DeviceRow) => () => {
    onUpdate(index, key, localRow[key]?.toString() || "");
  };

  return (
    <tr
      style={style}
      key={index}
      className={`transition-colors duration-300 ease-in-out ${
        index % 2 === 0
          ? "bg-gray-50 dark:bg-gray-800"
          : "bg-white dark:bg-gray-900"
      } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
    >
      <td className="px-2 py-1">
        <input
          type="text"
          value={localRow.item}
          onChange={handleChange("item")}
          onBlur={handleBlur("item")}
          className="w-full border border-gray-200 text-center p-1 rounded"
        />
      </td>
      <td className="px-2 py-1">
        <input
          type="text"
          value={localRow.description}
          onChange={handleChange("description")}
          onBlur={handleBlur("description")}
          className="w-full border border-gray-200 text-center p-1 rounded"
        />
      </td>
      <td className="px-2 py-1">
        <input
          type="number"
          value={localRow.quantity}
          onChange={handleChange("quantity")}
          onBlur={handleBlur("quantity")}
          className="w-full border border-gray-200 text-center p-1 rounded"
        />
      </td>
      <td className="px-2 py-1">
        <input
          type="text"
          value={localRow.unit_of_measurement}
          onChange={handleChange("unit_of_measurement")}
          onBlur={handleBlur("unit_of_measurement")}
          className="w-full border border-gray-200 text-center p-1 rounded"
        />
      </td>
      <td className="px-2 py-1">
        <input
          type="number"
          value={localRow.srp}
          onChange={handleChange("srp")}
          onBlur={handleBlur("srp")}
          className="w-full border border-gray-200 text-center p-1 rounded"
        />
      </td>
      <td className="px-2 py-1 text-center">
        {(Number(localRow.quantity) * Number(localRow.srp)).toFixed(2)}
      </td>
      <td className="px-2 py-1 text-center">
        <button
          type="button"
          onClick={() => onRemove(index)}
          className="hover:cursor-pointer ml-2 text-xs text-red-700 hover:underline uppercase"
        >
          Remove
        </button>
      </td>
    </tr>
  );
};

export default React.memo(HeaderTables);
