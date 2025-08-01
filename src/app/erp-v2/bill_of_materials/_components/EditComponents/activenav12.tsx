"use client";

import React, { useRef, useEffect, useCallback, memo } from "react";
import { useQuery } from "@tanstack/react-query";
import { FixedSizeList as List } from "react-window";
import { fetchbomId } from "@/api/bill_of_materials/fetchBomId";
import DeviceRowInput, { DeviceRow } from "./DeviceTable1";
import HeaderTitleInput from "./HeaderTitleInput ";
import HeaderTables from "./MyComponent";

interface Header {
  title: string;
  rows: DeviceRow[];
}

interface ActiveNav1Props {
  id: number | string;
  deviceRows1: DeviceRow[];
  setDeviceRows1: React.Dispatch<React.SetStateAction<DeviceRow[]>>;
  newHeaders1: Header[];
  addHeader1: () => void;
  updateNewHeaderTitle1: (headerIndex: number, newTitle: string) => void;
  updateNewHeaderRow1: (
    headerIndex: number,
    rowIndex: number,
    field: keyof DeviceRow,
    newValue: string
  ) => void;
  addRowToNewHeader1: (headerIndex: number) => void;
  removeRowFromNewHeader1: (headerIndex: number, rowIndex: number) => void;
  cancelNewHeader1: (headerIndex: number) => void;
}

// Memoized Row component for main deviceRows1 table
const DeviceRowMemo = memo(({ index, style, data }) => {
  const { items, onUpdate, onRemove } = data;
  const row = items[index];

  return (
    <div
      style={style}
      className="border-b border-gray-200 flex items-center px-2"
    >
      <input
        className="w-full border border-gray-300 rounded p-1 mr-2"
        value={row.item}
        onChange={(e) => onUpdate(index, "item", e.target.value)}
        placeholder="Item"
      />
      <input
        className="w-full border border-gray-300 rounded p-1 mr-2"
        value={row.description}
        onChange={(e) => onUpdate(index, "description", e.target.value)}
        placeholder="Description"
      />
      <input
        type="number"
        className="w-20 border border-gray-300 rounded p-1 mr-2 text-right"
        value={row.quantity}
        onChange={(e) => onUpdate(index, "quantity", e.target.value)}
        placeholder="Quantity"
      />
      <input
        className="w-28 border border-gray-300 rounded p-1 mr-2"
        value={row.unit_of_measurement}
        onChange={(e) => onUpdate(index, "unit_of_measurement", e.target.value)}
        placeholder="Unit"
      />
      <input
        type="number"
        className="w-28 border border-gray-300 rounded p-1 mr-2 text-right"
        value={row.srp}
        onChange={(e) => onUpdate(index, "srp", e.target.value)}
        placeholder="Unit Price"
      />
      <div className="w-28 text-right mr-2 font-semibold">
        {row.total_amount || "0.00"}
      </div>
      <button
        onClick={() => onRemove(index)}
        className="text-red-600 px-2 hover:text-red-800"
        title="Remove Row"
      >
        ×
      </button>
    </div>
  );
});

// Memoized Row component for newHeaders1 rows
const HeaderRowMemo = memo(({ index, style, data }) => {
  const { items, onUpdate, onRemove } = data;
  const row = items[index];

  return (
    <div
      style={style}
      className="border-b border-gray-200 flex items-center px-2"
    >
      {/* You can replace this with your HeaderTables component or build inputs here */}
      <HeaderTables
        row={row}
        index={index}
        onUpdate={(rowIndex, key, value) => onUpdate(rowIndex, key, value)}
        onRemove={(rowIndex) => onRemove(rowIndex)}
      />
    </div>
  );
});

const ActiveNav1: React.FC<ActiveNav1Props> = ({
  id,
  deviceRows1,
  setDeviceRows1,
  newHeaders1,
  addHeader1,
  updateNewHeaderTitle1,
  updateNewHeaderRow1,
  addRowToNewHeader1,
  removeRowFromNewHeader1,
  cancelNewHeader1,
}) => {
  const { data: BomData } = useQuery({
    queryKey: ["bom", id],
    queryFn: () => fetchbomId(id),
    enabled: !!id,
  });

  // Refs for main and header lists
  const listRef = useRef<List>(null);
  const headerListRefs = useRef<Record<number, List | null>>({});

  // Load BOM data into deviceRows1 on fetch
  useEffect(() => {
    if (BomData?.device_items) {
      const devices = Array.isArray(BomData.device_items)
        ? BomData.device_items
        : [BomData.device_items];

      const formatted = devices.map((device) => {
        const quantity = Number(device.quantity) || 0;
        const srp = Number(device.srp) || 0;
        return {
          item: device.item || "",
          description: device.description || "",
          quantity,
          unit_of_measurement: device.unit_of_measurement || "",
          srp,
          total_amount: (quantity * srp).toFixed(2),
          amount: device.amount || 0,
        };
      });
      setDeviceRows1(formatted);
    }
  }, [BomData, setDeviceRows1]);

  // Update deviceRows1 row handler
  const handleUpdateDeviceRow = useCallback(
    (index: number, key: keyof DeviceRow, value: string) => {
      setDeviceRows1((prev) => {
        const updated = [...prev];
        const updatedRow = { ...updated[index], [key]: value };

        const quantityNum =
          key === "quantity" ? Number(value) : Number(updated[index].quantity);
        const srpNum =
          key === "srp" ? Number(value) : Number(updated[index].srp);

        if (!isNaN(quantityNum) && !isNaN(srpNum)) {
          updatedRow.total_amount = (quantityNum * srpNum).toFixed(2);
        }

        updated[index] = updatedRow;
        return updated;
      });
    },
    [setDeviceRows1]
  );

  // Remove deviceRows1 row handler
  const handleRemoveDeviceRow = useCallback(
    (index: number) => {
      setDeviceRows1((prev) => prev.filter((_, i) => i !== index));
    },
    [setDeviceRows1]
  );

  // Add new deviceRows1 row with scroll
  const handleAddDeviceRow = () => {
    setDeviceRows1((prev) => {
      const newRows = [
        ...prev,
        {
          // use `import { v4 as uuidv4 } from "uuid";`

          item: "",
          description: "",
          quantity: 0,
          unit_of_measurement: "",
          srp: 0,
          total_amount: "",
          amount: 0,
        },
      ];

      setTimeout(() => {
        if (listRef.current) {
          listRef.current.scrollToItem(newRows.length - 1, "end");
        }
      }, 0);

      return newRows;
    });
  };

  // Add row to newHeaders1[headerIndex] with scroll
  const handleAddRowToHeader = (headerIndex: number) => {
    addRowToNewHeader1(headerIndex);

    setTimeout(() => {
      const list = headerListRefs.current[headerIndex];
      const rowCount = newHeaders1[headerIndex]?.rows.length ?? 0;
      if (list && rowCount > 0) {
        list.scrollToItem(rowCount - 1, "end");
      }
    }, 0);
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleAddDeviceRow}
          className="btn bg-blue-600 text-white px-3 py-1 rounded"
        >
          Add Row
        </button>
        <button
          type="button"
          onClick={addHeader1}
          className="btn bg-green-600 text-white px-3 py-1 rounded"
        >
          Add Header
        </button>
      </div>

      {/* Main deviceRows1 table header */}
      <div className="overflow-x-auto">
        <table className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-white text-black border-b-gray-400">
            <tr className="text-sm font-medium text-center uppercase">
              <th className="px-4 py-2">Item</th>
              <th className="px-4 py-2">Description</th>
              <th className="px-4 py-2">Quantity</th>
              <th className="px-4 py-2">Unit of measurement</th>
              <th className="px-4 py-2">Unit Price</th>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
        </table>

        {/* Virtualized main rows */}
        <div style={{ height: 400, width: "100%" }}>
          <List
            ref={listRef}
            height={400}
            itemCount={deviceRows1.length}
            itemSize={40}
            width="100%"
            itemData={{
              items: deviceRows1,
              onUpdate: handleUpdateDeviceRow,
              onRemove: handleRemoveDeviceRow,
            }}
            // itemKey={(index) => deviceRows1[index].id}
          >
            {DeviceRowMemo}
          </List>
        </div>

        {/* Subtotal */}
        <div className="p-2 text-right font-bold">
          Subtotal: ₱
          {deviceRows1
            .reduce((sum, r) => sum + Number(r.total_amount || 0), 0)
            .toFixed(2)}
        </div>
      </div>

      {/* Dynamic Headers */}
      {newHeaders1.map((header, headerIndex) => {
        return (
          <div
            key={headerIndex}
            className="border p-4 mt-4 rounded bg-white shadow-md"
          >
            <div className="flex justify-between mb-2 items-center">
              <button
                type="button"
                onClick={() => handleAddRowToHeader(headerIndex)}
                className="btn text-[10px] bg-blue-600 text-white px-2 py-1 rounded"
              >
                Add Row
              </button>

              <HeaderTitleInput
                value={header.title}
                onChange={(val: string) =>
                  updateNewHeaderTitle1(headerIndex, val)
                }
              />

              <button
                type="button"
                onClick={() => cancelNewHeader1(headerIndex)}
                className="btn text-[10px] bg-red-600 text-white px-2 py-1 rounded"
              >
                Remove Header
              </button>
            </div>

            {/* Header table header */}
            <div className="overflow-x-auto">
              <table className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg">
                <thead className="bg-white text-black border-b-gray-400">
                  <tr className="text-sm font-medium text-center uppercase">
                    <th className="px-4 py-2">Item</th>
                    <th className="px-4 py-2">Description</th>
                    <th className="px-4 py-2">Quantity</th>
                    <th className="px-4 py-2">Unit of measurement</th>
                    <th className="px-4 py-2">Unit Price</th>
                    <th className="px-4 py-2">Amount</th>
                    <th className="px-4 py-2">Action</th>
                  </tr>
                </thead>
              </table>

              {/* Virtualized header rows */}
              <div style={{ height: 300, width: "100%" }}>
                <List
                  ref={(el) => (headerListRefs.current[headerIndex] = el)}
                  height={300}
                  itemCount={header.rows.length}
                  itemSize={40}
                  width="100%"
                  itemData={{
                    items: header.rows,
                    onUpdate: (rowIndex, key, val) =>
                      updateNewHeaderRow1(headerIndex, rowIndex, key, val),
                    onRemove: (rowIndex) =>
                      removeRowFromNewHeader1(headerIndex, rowIndex),
                  }}
                  itemKey={(index) => header.rows[index].item + index}
                >
                  {HeaderRowMemo}
                </List>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ActiveNav1;
