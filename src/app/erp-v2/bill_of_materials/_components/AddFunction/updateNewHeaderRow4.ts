// // updateNewHeaderRow.ts
// import { Dispatch, SetStateAction } from "react";

// interface DeviceRoww2 {

//   item: string;
//   description: string;
//   quantity: number;
//   unit_of_measurement: string;
//   amount: string;
//   srp: number;
//   total_amount: string;
//     subrows: Subrow; // 👈 Add this line

// }
// interface Subrow {
//     item: string;
//     description: string;
//     quantity: number;
//     unit_of_measurement: string;
//     amount: string | number;
//     srp: string;
//   }
// interface HeaderType {
//   title: string;
//   rows: DeviceRoww2[];
// }

// export const updateNewHeaderRow4 = (
//   headerIndex: number,
//   rowIndex: number,
//   field: keyof DeviceRoww2,
//   newValue: string,
//   newHeaders: HeaderType[],
//   setNewHeaders4: Dispatch<SetStateAction<HeaderType[]>>
// ) => {
//   const updatedHeaders = [...newHeaders];
//   const row = updatedHeaders[headerIndex].rows[rowIndex];

//   if (field === "quantity" || field === "srp") {
//     row[field] = parseFloat(newValue) as number;
//   } else {
//     row[field] = newValue as any;
//   }

//   const quantity = row.quantity;
//   const srp = row.srp;

//   row.amount =
//     !isNaN(quantity) && !isNaN(srp) ? (quantity * srp).toFixed(2) : "";

//   row.total_amount = row.amount;

//   setNewHeaders4(updatedHeaders);
// };
import { Dispatch, SetStateAction } from "react";

// Fix Subrow
interface Subrow {
  item: string;
  description: string;
  quantity: number;
  unit_of_measurement: string;
  amount: string | number;
  srp: string;
}

// Main row structure
interface DeviceRoww2 {
  item: string;
  description: string;
  quantity: number;
  unit_of_measurement: string;
  amount: string;
  srp: number;
  total_amount: string;
  subrows: Subrow[];
}

// Header grouping
interface HeaderType {
  title: string;
  rows: DeviceRoww2[];
}

export const updateNewHeaderRow4 = (
  headerIndex: number,
  rowIndex: number,
  field: keyof DeviceRoww2,
  newValue: string,
  newHeaders: HeaderType[],
  setNewHeaders4: Dispatch<SetStateAction<HeaderType[]>>
): void => {
  const updatedHeaders = [...newHeaders];
  const row = updatedHeaders[headerIndex].rows[rowIndex];

  if (field === "quantity") {
    row.quantity = parseFloat(newValue);
  } else if (field === "srp") {
    row.srp = parseFloat(newValue);
  } else if (
    field === "item" ||
    field === "description" ||
    field === "unit_of_measurement"
  ) {
    row[field] = newValue as DeviceRoww2[typeof field]; // safe cast
  }

  const { quantity, srp } = row;
  row.amount = !isNaN(quantity) && !isNaN(srp) ? (quantity * srp).toFixed(2) : "";
  row.total_amount = row.amount;

  setNewHeaders4(updatedHeaders);
};
