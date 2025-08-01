// import { Supplier } from "@/api/cash-request/fetchSupplier";
// import { CashUnits } from "@/api/cash-request/fetchUnit";
// import { Items } from "@/api/cheque-request/fetchItems";
// import { FastField, FieldProps } from "formik";
// import React from "react";
// interface ItemRowProps {
//   index: number;
//   item: CashItem;
//   itemList?: Items[];
//   supplierList?: Supplier[];
//   unitsList?: CashUnits[];
//   setFieldValue: (
//     field: string,
//     value: number,
//     shouldValidate?: boolean
//   ) => void;
//   remove: (index: number) => void;
// }
// interface CashItem {
//   item: string;
//   quantity: number;
//   unit_price: number;
//   unit_of_measurement: string;
//   description: string;
//   supplier: string;
// }
// export const ItemRows: React.FC<ItemRowProps> = React.memo(
//   ({
//     index,
//     item,
//     itemList,
//     supplierList,
//     unitsList,
//     setFieldValue,
//     remove,
//   }) => (
//     <tr
//       className={`transition-colors duration-300 ease-in-out ${
//         index % 2 === 0
//           ? "bg-gray-50 dark:bg-gray-800"
//           : "bg-white dark:bg-gray-900"
//       } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
//     >
//       <td>
//         <FastField name={`cash_requisition_items[${index}].item`}>
//           {({ field }: FieldProps) => (
//             <>
//               <input
//                 {...field}
//                 list={`ItemList-${index}`}
//                 className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
//               />
//               <datalist id={`ItemList-${index}`}>
//                 {itemList?.map((opt) => (
//                   <option key={opt.id} value={opt.item} />
//                 ))}
//               </datalist>
//             </>
//           )}
//         </FastField>
//       </td>
//       <td>
//         <FastField name={`cash_requisition_items[${index}].quantity`}>
//           {({ field }: FieldProps) => (
//             <input
//               {...field}
//               type="number"
//               className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
//               onChange={(e) =>
//                 setFieldValue(
//                   `cash_requisition_items[${index}].quantity`,
//                   parseFloat(e.target.value) || 0
//                 )
//               }
//             />
//           )}
//         </FastField>
//       </td>
//       <td>
//         <FastField
//           as="select"
//           name={`cash_requisition_items[${index}].unit_of_measurement`}
//           className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
//         >
//           <option value="">Select</option>
//           {unitsList?.map((unit) => (
//             <option key={unit.id} value={unit.unit_of_measurement}>
//               {unit.unit_of_measurement}
//             </option>
//           ))}
//         </FastField>
//       </td>
//       <td>
//         <FastField name={`cash_requisition_items[${index}].description`}>
//           {({ field }: FieldProps) => (
//             <input
//               {...field}
//               className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
//             />
//           )}
//         </FastField>
//       </td>
//       <td>
//         <FastField name={`cash_requisition_items[${index}].supplier`}>
//           {({ field }: FieldProps) => (
//             <>
//               <input
//                 {...field}
//                 list={`SupplierList-${index}`}
//                 className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
//               />
//               <datalist id={`SupplierList-${index}`}>
//                 {supplierList?.map((sup) => (
//                   <option key={sup.id} value={sup.vendor} />
//                 ))}
//               </datalist>
//             </>
//           )}
//         </FastField>
//       </td>
//       <td>
//         <FastField name={`cash_requisition_items[${index}].unit_price`}>
//           {({ field }: FieldProps) => (
//             <input
//               {...field}
//               type="number"
//               className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white"
//               onChange={(e) =>
//                 setFieldValue(
//                   `cash_requisition_items[${index}].unit_price`,
//                   parseFloat(e.target.value) || 0
//                 )
//               }
//             />
//           )}
//         </FastField>
//       </td>
//       <td className="w-full border border-gray-200  text-center p-1 rounded placeholder:text-black dark:placeholder:text-white">
//         ₱{((item.quantity || 0) * (item.unit_price || 0)).toFixed(2)}
//       </td>
//       <td>
//         <div className="flex justify-center">
//           <button
//             type="button"
//             className="text-red-500 uppercase"
//             onClick={() => remove(index)}
//           >
//             Remove
//           </button>
//         </div>
//       </td>
//     </tr>
//   )
// );
// ItemRows.displayName = "ItemRow";
