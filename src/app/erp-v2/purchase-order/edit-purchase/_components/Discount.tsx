// // DiscountInput.tsx
// import { useField } from "formik";
// import React from "react";

// interface Props {
//   name: string;
//   label: string;
//   disabled?: boolean;
// }

// const DiscountInput: React.FC<Props> = React.memo(
//   ({ name, label, disabled }) => {
//     const [field] = useField(name);

//     return (
//       <div className="flex flex-col w-full">
//         <label className="font-semibold dark:text-white">{label}</label>
//         <input
//           {...field}
//           type="number"
//           className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center border border-gray-300 rounded p-[4px] text-sm"
//           disabled={disabled}
//         />
//       </div>
//     );
//   }
// );

// export default DiscountInput;
