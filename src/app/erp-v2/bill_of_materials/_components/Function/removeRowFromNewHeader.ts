// import { Dispatch, SetStateAction } from "react";

// interface DeviceRows2 {
// //   subrows: any;
//   unitPrice: string;
//   item: string;
//   description: string;
//   quantity: number;
//   unit_of_measurement: string;
//   srp: number;
//   total_amount: string;
//   amount: number;
// }

// interface HeaderType {
//   title: string;
//   rows: DeviceRows2[];
// }

// export const removeRowFromNewHeader1 = (
//   headerIndex: number,
//   rowIndex: number,
//   newHeaders: HeaderType[],
//   setNewHeaders: Dispatch<SetStateAction<HeaderType[]>>
// ) => {
//   setNewHeaders((prevHeaders) => {
//     const updatedHeaders = [...prevHeaders];
//     updatedHeaders[headerIndex].rows.splice(rowIndex, 1);
//     return updatedHeaders;
//   });
// };
import { Dispatch, SetStateAction } from "react";

interface DeviceRows2 {
  unitPrice: string;
  item: string;
  description: string;
  quantity: number;
  unit_of_measurement: string;
  srp: number;
  total_amount: string;
  amount: number;
}

interface HeaderType {
  title: string;
  rows: DeviceRows2[];
}

export const removeRowFromNewHeader1 = (
  headerIndex: number,
  rowIndex: number,
  newHeaders: HeaderType[],
  setNewHeaders: Dispatch<SetStateAction<HeaderType[]>>
) => {
  setNewHeaders((prevHeaders) => {
    // Make a shallow copy of headers
    const updatedHeaders = [...prevHeaders];

    // Make a shallow copy of the header to update
    const headerToUpdate = { ...updatedHeaders[headerIndex] };

    // Create a new rows array without the removed row (immutable)
    headerToUpdate.rows = headerToUpdate.rows.filter((_, i) => i !== rowIndex);

    // Update the headers array with the updated header
    updatedHeaders[headerIndex] = headerToUpdate;

    return updatedHeaders;
  });
};

