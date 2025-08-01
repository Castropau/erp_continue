import React, { useRef, useEffect, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
// import { FixedSizeList as List } from "react-window";
import { FixedSizeList as List, ListOnScrollProps } from "react-window";

// import { useDebouncedCallback } from "./bounce";
import { fetchbomId } from "@/api/bill_of_materials/fetchBomId";
import DeviceRowInput, { DeviceRow } from "./DeviceTable1";
import HeaderTitleInput from "./HeaderTitleInput ";
import HeaderTables from "./MyComponent";
// import { v4 as uuidv4 } from "uuid"; // install with: npm install uuid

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
  const listRef = useRef<List>(null);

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

  // const updateDeviceRow = useCallback(
  //   (index: number, key: keyof DeviceRow, value: string | number) => {
  //     setDeviceRows1((prev) => {
  //       const updated = [...prev];
  //       updated[index] = { ...updated[index], [key]: value };
  //       return updated;
  //     });
  //   },
  //   [setDeviceRows1]
  // );
  const updateDeviceRow = useCallback(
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

  // const debouncedUpdate = useDebouncedCallback(updateDeviceRow, 300);

  const removeDeviceRow1 = useCallback(
    (index: number) => {
      setDeviceRows1((prev) => prev.filter((_, i) => i !== index));
    },
    [setDeviceRows1]
  );

  // const handleAddRow = () => {
  //   setDeviceRows1((prev) => [
  //     ...prev,
  //     {
  //       item: "",
  //       description: "",
  //       quantity: 0,
  //       unit_of_measurement: "",
  //       srp: 0,
  //       total_amount: "",
  //       amount: 0,
  //     },
  //   ]);
  // };
  // const handleAddRow = () => {
  //   setDeviceRows1((prev) => [
  //     ...prev,
  //     {
  //       // id: uuidv4(), // 🔑 Stable key
  //       item: "",
  //       description: "",
  //       quantity: 0,
  //       unit_of_measurement: "",
  //       srp: 0,
  //       total_amount: "",
  //       amount: 0,
  //     },
  //   ]);
  // };
  const handleAddRow = () => {
    setDeviceRows1((prev) => {
      const updated = [
        ...prev,
        {
          // id: uuidv4(),
          item: "",
          description: "",
          quantity: 0,
          unit_of_measurement: "",
          srp: 0,
          total_amount: "",
          amount: 0,
        },
      ];

      // Wait for state update before scrolling
      setTimeout(() => {
        if (listRef.current) {
          listRef.current.scrollToItem(updated.length - 1, "end");
        }
      }, 0);

      return updated;
    });
  };
  const headerListRefs = useRef<Record<number, List | null>>({});

  // Row renderer for main deviceRows1 table
  const Row = ({
    index,
    style,
  }: {
    index: number;
    style: React.CSSProperties;
  }) => {
    const row = deviceRows1[index];
    return (
      <div style={style} key={row.item}>
        <table className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg">
          <tbody>
            <DeviceRowInput
              row={row}
              index={index}
              onUpdate={updateDeviceRow}
              onRemove={removeDeviceRow1}
            />
          </tbody>
        </table>
      </div>
    );
  };
  const handleAddRowToHeader = (headerIndex: number) => {
    addRowToNewHeader1(headerIndex);

    // Delay scroll to next render cycle
    setTimeout(() => {
      const listRef = headerListRefs.current[headerIndex];
      const rowCount = newHeaders1[headerIndex]?.rows.length ?? 0;

      if (listRef && rowCount > 0) {
        listRef.scrollToItem(rowCount - 1, "end");
      }
    }, 0);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <button type="button" onClick={handleAddRow} className="btn">
          Add Row
        </button>
        <button type="button" onClick={addHeader1} className="btn">
          Add Header
        </button>
      </div>

      {/* Main deviceRows1 table */}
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
        <div style={{ height: 400, width: "100%" }}>
          <List
            ref={listRef}
            height={400}
            itemCount={deviceRows1.length}
            itemSize={35}
            width="100%"
            itemKey={(index) => deviceRows1[index].item + index}
          >
            {Row}
          </List>
        </div>
        <div className="p-2 text-right font-bold">
          Subtotal: ₱
          {deviceRows1
            .reduce((sum, r) => sum + Number(r.total_amount || 0), 0)
            .toFixed(2)}
        </div>
      </div>

      {/* Dynamic headers with react-window virtualization */}
      {newHeaders1.map((header, headerIndex) => {
        // Row renderer for each header rows list
        const HeaderRowRenderer = ({
          index,
          style,
        }: {
          index: number;
          style: React.CSSProperties;
        }) => (
          <table
            className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg mb-1"
            style={style}
          >
            <tbody>
              <HeaderTables
                row={header.rows[index]}
                index={index}
                onUpdate={(rowIndex, key, value) =>
                  updateNewHeaderRow1(headerIndex, rowIndex, key, value)
                }
                onRemove={(rowIndex) =>
                  removeRowFromNewHeader1(headerIndex, rowIndex)
                }
              />
            </tbody>
          </table>
        );

        return (
          <div key={headerIndex} className="border p-4 mt-4 rounded bg-white">
            <div className="flex justify-between mb-2 items-center">
              {/* <button
                type="button"
                onClick={() => addRowToNewHeader1(headerIndex)}
                className="btn text-[10px]"
              >
                Add Row
              </button> */}
              <button
                type="button"
                onClick={() => handleAddRowToHeader(headerIndex)}
                className="btn text-[10px]"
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
                className="btn text-[10px]"
              >
                Remove Header
              </button>
            </div>

            {/* Fixed header table for the header */}
            <div className="overflow-x-auto">
              <table className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg">
                <thead className="bg-white text-black border-b-gray-400">
                  <tr className="text-sm font-medium text-center uppercase">
                    <th className="px-4 py-2">Item</th>
                    <th className="px-4 py-2">Description</th>
                    <th className="px-4 py-2">Quantity</th>
                    <th className="px-4 py-2">Unit</th>
                    <th className="px-4 py-2">Unit Price</th>
                    <th className="px-4 py-2">Amount</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
              </table>
            </div>

            {/* Virtualized rows */}
            <div className="overflow-y-auto" style={{ maxHeight: 200 }}>
              <List
                ref={(ref) => {
                  headerListRefs.current[headerIndex] = ref;
                }}
                height={200}
                itemCount={header.rows.length}
                itemSize={40} // adjust if needed
                width="100%"
              >
                {HeaderRowRenderer}
              </List>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default React.memo(ActiveNav1);
