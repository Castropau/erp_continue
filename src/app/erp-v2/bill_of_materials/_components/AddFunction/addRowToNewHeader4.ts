// Type definitions
export interface DeviceRow5 {
  item: string;
  description: string;
  quantity: number;
  unit_of_measurement: string;
  srp: number;
  total_amount: string;
  amount: string;
  subrows: Subrow;
  //   unitPrice: string;
}

export interface Header5 {
  title: string;
  rows: DeviceRow5[];
}
interface Subrow {
  item: string;
  description: string;
  quantity: number;
  unit_of_measurement: string;
  amount: string | number;
  srp: number;
}
// Function to add a row to a specific header
export const addRowToNewHeader4 = (
  headerIndex: number,
  newHeaders: Header5[],
  setNewHeaders4: React.Dispatch<React.SetStateAction<Header5[]>>
) => {
  const updated = [...newHeaders];
  updated[headerIndex].rows.push({
    item: "",
    description: "",
    quantity: 0,
    unit_of_measurement: "",
    srp: 0,
    amount: "",
    // subrows: undefined,
    total_amount: "",
    // unitPrice: "",
    subrows: {
      item: "",
      description: "",
      quantity: 0,
      unit_of_measurement: "",
      amount: 0,
      srp:  0,
    },
  });
  setNewHeaders4(updated);
};
