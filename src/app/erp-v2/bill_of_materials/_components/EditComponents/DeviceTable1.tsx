import React, { useState, useEffect, useRef } from "react";

export interface DeviceRow {
  item: string;
  description: string;
  quantity: number;
  unit_of_measurement: string;
  srp: number;
  total_amount: string;
  amount: number;
}

interface Props {
  row: DeviceRow;
  index: number;
  onUpdate: (index: number, key: keyof DeviceRow, value: string) => void;
  onRemove: (index: number) => void;
  style?: React.CSSProperties;
}

const DeviceRowInput: React.FC<Props> = React.memo(
  ({ row, index, onUpdate, onRemove, style }) => {
    const [localRow, setLocalRow] = useState(row);

    // Which input is currently focused? Keep track to restore focus after re-render
    const focusedInputRef = useRef<keyof DeviceRow | null>(null);

    // Create refs for each input so we can focus programmatically
    const inputRefs = {
      item: useRef<HTMLInputElement>(null),
      description: useRef<HTMLInputElement>(null),
      quantity: useRef<HTMLInputElement>(null),
      unit_of_measurement: useRef<HTMLInputElement>(null),
      srp: useRef<HTMLInputElement>(null),
    };

    // useEffect(() => {
    //   setLocalRow(row);
    // }, [row]);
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

    // After every render, restore focus if any input was focused before

    const handleFocus = (key: keyof DeviceRow) => () => {
      focusedInputRef.current = key;
    };

    const handleBlur = (key: keyof DeviceRow) => () => {
      focusedInputRef.current = null;
      // Immediately notify parent on blur
      const val = String(localRow[key]);
      onUpdate(index, key, val);

      if (key === "quantity" || key === "srp") {
        const quantityNum = Number(localRow.quantity);
        const srpNum = Number(localRow.srp);
        if (!isNaN(quantityNum) && !isNaN(srpNum)) {
          onUpdate(index, "total_amount", (quantityNum * srpNum).toFixed(2));
        }
      }
    };

    const handleChange = (key: keyof DeviceRow, value: string) => {
      setLocalRow((prev) => {
        const updated = { ...prev, [key]: value };

        if (key === "quantity" || key === "srp") {
          const quantityNum =
            key === "quantity" ? Number(value) : Number(prev.quantity);
          const srpNum = key === "srp" ? Number(value) : Number(prev.srp);

          if (!isNaN(quantityNum) && !isNaN(srpNum)) {
            updated.total_amount = (quantityNum * srpNum).toFixed(2);
          }
        }
        return updated;
      });
    };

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

    const onInputChange =
      (key: keyof DeviceRow) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        handleChange(key, val);
        notifyParent(key, val);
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
        {/* {" "} */}
        <td>
          <input
            ref={inputRefs.item}
            type="text"
            name="item"
            value={localRow.item}
            onFocus={handleFocus("item")}
            onBlur={handleBlur("item")}
            onChange={onInputChange("item")}
            className="w-full border border-gray-200 text-center p-1 rounded"
          />
        </td>
        <td>
          <input
            ref={inputRefs.description}
            type="text"
            name="item"
            value={localRow.description}
            onFocus={handleFocus("description")}
            onBlur={handleBlur("description")}
            onChange={onInputChange("description")}
            className="w-full border border-gray-200 text-center p-1 rounded"
          />
        </td>
        <td>
          <input
            ref={inputRefs.quantity}
            type="number"
            name="item"
            value={localRow.quantity}
            onFocus={handleFocus("quantity")}
            onBlur={handleBlur("quantity")}
            onChange={onInputChange("quantity")}
            className="w-full border border-gray-200 text-center p-1 rounded"
          />
        </td>
        <td>
          <input
            ref={inputRefs.unit_of_measurement}
            type="text"
            name="item"
            value={localRow.unit_of_measurement}
            onFocus={handleFocus("unit_of_measurement")}
            onBlur={handleBlur("unit_of_measurement")}
            onChange={onInputChange("unit_of_measurement")}
            className="w-full border border-gray-200 text-center p-1 rounded"
          />
        </td>
        <td>
          <input
            ref={inputRefs.srp}
            type="number"
            name="item"
            value={localRow.srp}
            onFocus={handleFocus("srp")}
            onBlur={handleBlur("srp")}
            onChange={onInputChange("srp")}
            className="w-full border border-gray-200 text-center p-1 rounded"
          />
        </td>
        <td>
          <input
            type="text"
            value={localRow.total_amount}
            readOnly
            className="w-full border border-gray-200 text-center p-1 rounded"
          />
        </td>
        <td className="text-center">
          <button
            type="button"
            className="text-red-600 text-xs uppercase hover:underline"
            onClick={() => onRemove(index)}
          >
            Remove
          </button>
        </td>
      </tr>
    );
  }
);
DeviceRowInput.displayName = "DeviceRowInput";

export default DeviceRowInput;
