"use client";
import React, { useCallback, useState, memo, useRef } from "react";
import { FixedSizeList as List } from "react-window";

const Row = memo(({ index, style, data }) => {
  const { items, onInputChange } = data;
  const item = items[index];

  return (
    <div style={style}>
      <input
        type="text"
        value={item.value}
        onChange={(e) => onInputChange(index, e.target.value)}
        className="w-full border border-gray-200 text-center p-1 rounded"
      />
    </div>
  );
});

export const MyVirtualTable = () => {
  const [items, setItems] = useState(
    Array.from({ length: 10 }, (_, i) => ({
      value: `Row ${i + 1} data`,
    }))
  );

  const listRef = useRef<List>(null);

  const handleInputChange = useCallback((index, value) => {
    setItems((prev) => {
      const newItems = [...prev];
      newItems[index] = { ...newItems[index], value };
      return newItems;
    });
  }, []);

  const handleAddRow = () => {
    setItems((prev) => {
      const newItems = [...prev, { value: "" }];
      // After state update, scroll to last item
      setTimeout(() => {
        if (listRef.current) {
          listRef.current.scrollToItem(newItems.length - 1, "end");
        }
      }, 0);
      return newItems;
    });
  };

  const handleRemoveRow = () => {
    setItems((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev));
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex gap-2">
        <button
          onClick={handleAddRow}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Add Row
        </button>
        <button
          onClick={handleRemoveRow}
          className="px-3 py-1 bg-red-600 text-white rounded"
        >
          Remove Row
        </button>
      </div>
      <table className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg">
        <thead className="bg-white text-black border-b-gray-400">
          <tr className="text-sm font-medium text-center uppercase">
            <th className="px-4 py-2">Item</th>
          </tr>
        </thead>
      </table>
      <List
        ref={listRef}
        height={400}
        itemCount={items.length}
        itemSize={35}
        width={300}
        itemData={{ items, onInputChange: handleInputChange }}
      >
        {Row}
      </List>
    </div>
  );
};
