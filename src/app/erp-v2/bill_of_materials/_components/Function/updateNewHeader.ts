// // updateNewHeaderRow.ts
// import { Dispatch, SetStateAction } from "react";

// interface DeviceRoww2 {
//   unitPrice: string;
//   item: string;
//   description: string;
//   quantity: number;
//   unit_of_measurement: string;
//   amount: number;
//   srp: number;
//   total_amount: string;
//     // subrows: any; // 👈 Add this line

// }

// interface HeaderType {
//   title: string;
//   rows: DeviceRoww2[];
// }

// export const updateNewHeaderRow = (
//   headerIndex: number,
//   rowIndex: number,
//   field: keyof DeviceRoww2,
//   newValue: string,
//   newHeaders: HeaderType[],
//   setNewHeaders: Dispatch<SetStateAction<HeaderType[]>>
// ) => {
//   const updatedHeaders = [...newHeaders];
//   const row = updatedHeaders[headerIndex].rows[rowIndex];

//   if (field === "quantity" || field === "srp") {
//     row[field] = parseFloat(newValue) as number;
//   } else {
//     row[field] = newValue as string;
//   }

//   const quantity = row.quantity;
//   const srp = row.srp;

// //   row.amount =
// //     !isNaN(quantity) && !isNaN(srp) ? (quantity * srp).toFixed(2) : 0;
// row.amount =
//   !isNaN(quantity) && !isNaN(srp) ? quantity * srp : 0;

// row.total_amount = row.amount.toFixed(2); // string output


// //   row.total_amount = row.amount;
//   row.total_amount = row.amount.toFixed(2); // ✅ keep this only


//   setNewHeaders(updatedHeaders);
// };
import { Dispatch, SetStateAction } from "react";

interface DeviceRoww2 {
  unitPrice: string;
  item: string;
  description: string;
  quantity: number;
  unit_of_measurement: string;
  amount: number;
  srp: number;
  total_amount: string;
}

interface HeaderType {
  title: string;
  rows: DeviceRoww2[];
}

export const updateNewHeaderRow = (
  headerIndex: number,
  rowIndex: number,
  field: keyof DeviceRoww2,
  newValue: string,
  newHeaders: HeaderType[],
  setNewHeaders: Dispatch<SetStateAction<HeaderType[]>>
) => {
  const updatedHeaders = [...newHeaders];
  const row = updatedHeaders[headerIndex].rows[rowIndex];

//   if (field === "quantity" || field === "srp") {
//     row[field] = parseFloat(newValue) as number;
//   } else {
//     row[field] = newValue as string;
//   }
if (field === "quantity" || field === "srp") {
    row[field] = parseFloat(newValue) as number;
  } else if (
    field === "unitPrice" ||
    field === "item" ||
    field === "description" ||
    field === "unit_of_measurement" ||
    field === "total_amount"
  ) {
    row[field] = newValue;
  }

  const quantity = row.quantity;
  const srp = row.srp;

  row.amount = !isNaN(quantity) && !isNaN(srp) ? quantity * srp : 0;
  row.total_amount = row.amount.toFixed(2); // ✅ keep this only

  setNewHeaders(updatedHeaders);
};

