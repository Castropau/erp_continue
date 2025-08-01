import { DeviceRow } from "./DeviceTable1";
import HeaderTables from "./MyComponent";
import { FixedSizeList as List } from "react-window";

export const VirtualizedBody = ({
  rows,
  headerIndex,
  updateNewHeaderRow1,
  removeRowFromNewHeader1,
}: {
  rows: DeviceRow[];
  headerIndex: number;
  updateNewHeaderRow1: (
    headerIndex: number,
    rowIndex: number,
    field: keyof DeviceRow,
    newValue: string
  ) => void;
  removeRowFromNewHeader1: (headerIndex: number, rowIndex: number) => void;
}) => {
  const Row = ({
    index,
    style,
  }: {
    index: number;
    style: React.CSSProperties;
  }) => {
    return (
      <HeaderTables
        row={rows[index]}
        index={index}
        onUpdate={(rowIndex, key, value) =>
          updateNewHeaderRow1(headerIndex, rowIndex, key, value)
        }
        onRemove={(rowIndex) => removeRowFromNewHeader1(headerIndex, rowIndex)}
        style={style} // pass style here for react-window positioning
      />
    );
  };

  return (
    <List
      height={400}
      itemCount={rows.length}
      itemSize={35}
      width="100%"
      className="block"
    >
      {Row}
    </List>
  );
};
