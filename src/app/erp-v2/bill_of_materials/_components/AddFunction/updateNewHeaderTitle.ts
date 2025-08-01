import { Dispatch, SetStateAction } from "react";

interface DeviceRows2 {
//   subrows: Subrow[];
  unitPrice: string;
  item: string;
  description: string;
  quantity: number;
  unit_of_measurement: string;
  srp: number;
  total_amount: string;
  amount: string;
}
// interface Subrow{
//      amount: string | number | readonly string[] | undefined;
//     unit_of_measurement: string;
//     quantity: number;
//     description: string | number | readonly string[] | undefined;
//     item: string | number | readonly string[] | undefined;
//     srp: "";
// }
interface HeaderType {
  title: string;
  rows: DeviceRows2[];
}

export const updateNewHeaderTitle = (
  headerIndex: number,
  newTitle: string,
  newHeaders: HeaderType[],
  setNewHeaders: Dispatch<SetStateAction<HeaderType[]>>
) => {
  const updatedHeaders = [...newHeaders];
  updatedHeaders[headerIndex].title = newTitle;
  setNewHeaders(updatedHeaders);
};
