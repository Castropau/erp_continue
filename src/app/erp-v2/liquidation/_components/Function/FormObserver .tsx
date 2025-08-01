// import { useFormikContext } from "formik";
// import { useMemo } from "react";

// type Props = {
//   setMemoizedValues: (onChange: any, balanceMap: string[]) => void;
//   createHandleChange: (
//     setFieldValue: any,
//     values: any
//   ) => (
//     index: number,
//     key: string
//   ) => (e: React.ChangeEvent<HTMLInputElement>) => void;
// };

// export const FormObserver = ({
//   setMemoizedValues,
//   createHandleChange,
// }: Props) => {
//   const { values, setFieldValue } = useFormikContext<any>();

//   const onChange = useMemo(
//     () => createHandleChange(setFieldValue, values),
//     [setFieldValue, values]
//   );

//   const balanceMap = useMemo(
//     () =>
//       values.tableRows.map((row: any) =>
//         (row.expenses - row.cashFromAccounting).toFixed(2)
//       ),
//     [values.tableRows]
//   );

//   // Update parent state
//   setMemoizedValues(onChange, balanceMap);

//   return null;
// };
