// Final optimized EditCash.tsx with memoized row and TypeScript types
"use client";
import React, { useState } from "react";
import {
  Formik,
  Form,
  FieldArray,
  // FastField,
  Field,
  FormikHelpers,
  // FieldProps,
} from "formik";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CashUnits } from "@/api/cash-request/fetchUnit";
import { ChequeItems } from "@/api/cheque-request/fetchItems";
import { fetchUserLists } from "@/api/cash-request/fetchUsers";
import { Supplier } from "@/api/cash-request/fetchSupplier";
import { User } from "@/api/User/fetchUserList";
import { fetchCashRequestId } from "@/api/cash-request/fetchCashRequestId";
import { updateCashId } from "@/api/cash-request/updateCashRequestId";
import { usePathname } from "next/navigation";
import LoadingSpinner from "@/components/Loading/LoadingSpinner";
import Link from "next/link";
import ServerError from "@/components/Error/ServerError";
import { ItemRows } from "../../_components/Table/CashTable";

interface CashItem {
  item: string;
  quantity: number;
  unit_price: number;
  unit_of_measurement: string;
  description: string;
  supplier: string;
}

interface CashFormValues {
  date_created: string;
  id: number;
  special_instructions: string;
  project_name: string;
  delivery_address: string;
  requested_by: number;
  date_requested: string;
  cash_requisition_items: CashItem[];
  discount: number;
  vat_percentage: number;
  less_ewt: number;
  sub_total: string;
  total: string;
  vat_value: string;
  ewt_value: string;
  grand_total: string;

  status: string;
}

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
// const calculateFinancials = (
//   items: CashItem[],
//   discount: number,
//   vat_percentage: number,
//   less_ewt: number
// ) => {
//   return useMemo(() => {
//     const subtotal = items.reduce(
//       (sum, item) => sum + (item.quantity || 0) * (item.unit_price || 0),
//       0
//     );
//     const discounted = subtotal - (discount || 0);
//     const vat = ((vat_percentage || 0) / 100) * discounted;
//     const ewt = ((less_ewt || 0) / 100) * discounted;
//     const grandTotal = discounted + vat - ewt;
//     return { subtotal, vat, ewt, grandTotal };
//   }, [items, discount, vat_percentage, less_ewt]);
// };
const calculateFinancials = (
  items: CashItem[],
  discount: number,
  vat_percentage: number,
  less_ewt: number
) => {
  const subtotal = items.reduce(
    (sum, item) => sum + (item.quantity || 0) * (item.unit_price || 0),
    0
  );
  const discounted = subtotal - (discount || 0);
  const vat = ((vat_percentage || 0) / 100) * discounted;
  const ewt = ((less_ewt || 0) / 100) * discounted;
  const grandTotal = discounted + vat - ewt;
  return { subtotal, vat, ewt, grandTotal };
};
// const ItemRow: React.FC<ItemRowProps> = React.memo(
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
// ItemRow.displayName = "ItemRow";

const EditCash: React.FC = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState<string | null>(null);
  const pathname = usePathname();
  //   const [cashRequestData, setCheque] = useState<RequisitionCashId | null>(null);
  const queryClient = useQueryClient();

  const id = pathname?.split("/").pop();
  const { data: unitsList } = useQuery({
    queryKey: ["units"],
    queryFn: CashUnits,
  });
  const { data: itemList } = useQuery({
    queryKey: ["items"],
    queryFn: ChequeItems,
  });
  const { data: supplierList } = useQuery({
    queryKey: ["supplier"],
    queryFn: Supplier,
  });
  const { data: usersList } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUserLists,
  });
  const {
    data: cashRequestData,
    isLoading: isCashLoading,
    error: cashRequestError,
    // isPending,
  } = useQuery({
    queryKey: ["cash", id],
    queryFn: () => fetchCashRequestId(id as string), // Fetching cash data
    enabled: !!id, // Only fetch when ID is available
  });

  const { mutate: updatedUserCash } = useMutation({
    mutationFn: (data: updateCashId) =>
      updateCashId(cashRequestData!.id as number, data),
    onSuccess: () => {
      console.log("cash updated successfully");

      queryClient.invalidateQueries({ queryKey: ["cash", id] });
      queryClient.invalidateQueries({ queryKey: ["cash"] });
      // setShowEditModal(false);
    },
    onError: (error) => {
      console.error("Error updating cheque:", error);
    },
  });
  const initialValues: updateCashId = {
    // special_instructions: "",
    // project_name: "",
    // delivery_address: "",
    // requested_by: "",
    // date_requested: "",
    // cash_requisition_items: [
    //   {
    //     item: "",
    //     quantity: 0,
    //     unit_price: 0,
    //     unit_of_measurement: "",
    //     description: "",
    //     supplier: "",
    //   },
    // ],
    // discount: 0,
    // vat_percentage: 12,
    // less_ewt: 0,
    id: cashRequestData?.id || 0,
    requested_by: cashRequestData?.requested_by?.id || 0,
    // requested_by: cashRequestData?.requested_by || {
    //   id: cashRequestData?.requested_by.id,
    //   // username: "",
    //   // full_name: "",
    //   // role: "",
    //   // department: "",
    //   // contact_number: "",
    // },

    date_requested: cashRequestData?.date_requested || "",
    date_created: cashRequestData?.date_created || "",
    cash_requisition_items: cashRequestData?.cash_requisition_items || [
      {
        id: 0,
        total_price: "",
        item: "",
        supplier: "",
        unit_of_measurement: "",
        quantity: 0,
        unit_price: 0,
        description: "",
      },
    ],
    sub_total: cashRequestData?.sub_total || "",
    total: cashRequestData?.total || "",
    vat_value: cashRequestData?.vat_value || "",
    ewt_value: cashRequestData?.ewt_value || "",
    grand_total: cashRequestData?.grand_total || "",
    special_instructions: cashRequestData?.special_instructions || "",
    project_name: cashRequestData?.project_name || "",
    delivery_address: cashRequestData?.delivery_address || "",
    status: cashRequestData?.status || "",
    discount: cashRequestData?.discount || 0,
    vat_percentage: cashRequestData?.vat_percentage || 0,
    less_ewt: cashRequestData?.less_ewt || 0,
  };
  const handleSubmit = async (
    values: updateCashId,
    { setSubmitting }: FormikHelpers<updateCashId>
  ) => {
    try {
      setIsLoading(true); // Show spinner immediately
      await updatedUserCash(values); // Submit the form data
      console.log(values);

      setShowSuccess(true); // Show the success alert

      setTimeout(() => {
        setIsLoading(false); // Hide spinner
        window.location.href = "/erp-v2/cash-request/"; // 🔁 Redirect to dashboard
      }, 2000);
    } catch (error) {
      console.error("Submission failed:", error);
    } finally {
      setSubmitting(false);
    }
  };
  // const calculateFinancials = (
  //   items: CashItem[],
  //   discount: number,
  //   vat_percentage: number,
  //   less_ewt: number
  // ) => {
  //   const subtotal = items.reduce(
  //     (sum, item) => sum + (item.quantity || 0) * (item.unit_price || 0),
  //     0
  //   );
  //   const discounted = subtotal - (discount || 0);
  //   const vat = ((vat_percentage || 0) / 100) * discounted;
  //   const ewt = ((less_ewt || 0) / 100) * discounted;
  //   const grandTotal = discounted + vat - ewt;
  //   return { subtotal, vat, ewt, grandTotal };
  // };
  // const calculateFinancials = (
  //   items: CashItem[],
  //   discount: number,
  //   vat_percentage: number,
  //   less_ewt: number
  // ) => {
  //   return useMemo(() => {
  //     const subtotal = items.reduce(
  //       (sum, item) => sum + (item.quantity || 0) * (item.unit_price || 0),
  //       0
  //     );
  //     const discounted = subtotal - (discount || 0);
  //     const vat = ((vat_percentage || 0) / 100) * discounted;
  //     const ewt = ((less_ewt || 0) / 100) * discounted;
  //     const grandTotal = discounted + vat - ewt;
  //     return { subtotal, vat, ewt, grandTotal };
  //   }, [items, discount, vat_percentage, less_ewt]);
  // };
  if (isCashLoading) {
    return <LoadingSpinner />;
  }
  if (cashRequestError) {
    return <ServerError />;
  }
  return (
    <>
      <>
        {showSuccess && (
          <div
            role="alert"
            className={`alert alert-success transition-opacity duration-500 ${
              isLoading ? "opacity-100" : "opacity-100"
            } mb-2 fixed top-5 right-5 shadow-lg z-50 w-fit`}
          >
            {isLoading ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 shrink-0 stroke-current"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
            <span>{isLoading ? "Updating..." : "Updated successfully!"}</span>
          </div>
        )}
        <div className="flex justify-start mr-2 mt-2 gap-2">
          <Link
            className="btn  text-black uppercase"
            href="/erp-v2/cash-request/"
          >
            Back to cash list
          </Link>
        </div>
      </>
      <Formik
        initialValues={initialValues}
        // onSubmit={(values) => console.log(values)}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue }) => {
          // const subtotal = useMemo(
          //   () =>
          //     values.cash_requisition_items.reduce(
          //       (sum, item) =>
          //         sum + (item.quantity || 0) * (item.unit_price || 0),
          //       0
          //     ),
          //   [values.cash_requisition_items]
          // );

          // const discounted = useMemo(
          //   () => subtotal - (values.discount || 0),
          //   [subtotal, values.discount]
          // );
          // const vat = useMemo(
          //   () => ((values.vat_percentage || 0) / 100) * discounted,
          //   [discounted, values.vat_percentage]
          // );
          // const ewt = useMemo(
          //   () => ((values.less_ewt || 0) / 100) * discounted,
          //   [discounted, values.less_ewt]
          // );
          // const grandTotal = useMemo(
          //   () => discounted + vat - ewt,
          //   [discounted, vat, ewt]
          // );
          const { subtotal, vat, ewt, grandTotal } = calculateFinancials(
            values.cash_requisition_items,
            values.discount,
            values.vat_percentage,
            values.less_ewt
          );

          const formFields = [
            {
              type: "text",
              name: "special_instructions",
              placeholder: "Enter special instructions",
              label: "Special Instructions",
              value: values.special_instructions,
            },
            {
              type: "text",
              name: "project_name",
              placeholder: "Enter project name",
              label: "Project Name",
              value: values.project_name,
            },
            {
              type: "text",
              name: "delivery_address",
              placeholder: "Enter delivery address",
              label: "Delivery Address",
              value: values.delivery_address,
            },
            {
              type: "select",
              name: "requested_by",
              label: "Requested By",
              options:
                usersList?.map((user: User) => ({
                  value: user.id.toString(),
                  label: user.full_name,
                })) || [],
            },
            {
              type: "date",
              name: "date_requested",
              placeholder: "Select date",
              label: "Date Requested",
              value: values.date_requested,
            },
          ];

          return (
            <Form className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-6">
                {formFields.map((item) => (
                  <div key={item.name} className="ml-2 mt-2">
                    <label
                      htmlFor={item.name}
                      className="block text-sm font-bold uppercase text-center dark:text-white"
                    >
                      {item.label}
                    </label>
                    {item.type === "select" ? (
                      <Field
                        as="select"
                        id={item.name}
                        name={item.name}
                        value={
                          values[item.name as keyof CashFormValues] as string
                        }
                        className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded block w-full p-[4px] text-sm"
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                          setFieldValue(item.name, e.target.value)
                        }
                      >
                        <option value=""></option>
                        {item.options?.map(
                          (option: { value: string; label: string }) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          )
                        )}
                      </Field>
                    ) : (
                      <Field
                        as={item.type === "textarea" ? "textarea" : "input"}
                        type={item.type === "textarea" ? undefined : item.type}
                        id={item.name}
                        name={item.name}
                        placeholder={item.placeholder}
                        className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded block w-full p-[4px] text-sm"
                      />
                    )}
                  </div>
                ))}
              </div>

              <FieldArray name="cash_requisition_items">
                {({ remove, push }) => (
                  <>
                    <button
                      type="button"
                      className="btn mb-2 uppercase"
                      onClick={() =>
                        push({
                          item: "",
                          quantity: 0,
                          unit_price: 0,
                          unit_of_measurement: "",
                          description: "",
                          supplier: "",
                        })
                      }
                    >
                      Add Row
                    </button>
                    <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
                      <table
                        style={{ width: "100%" }}
                        className="table  table-xs w-full border border-gray-200 rounded-lg shadow-lg"
                      >
                        <thead className="bg-white text-black  border-b-gray-400">
                          <tr className="text-sm font-medium text-center uppercase">
                            <th className="px-4 py-2">Item</th>
                            <th className="px-4 py-2">Quantity</th>
                            <th className="px-4 py-2">Unit</th>
                            <th className="px-4 py-2">Description</th>
                            <th className="px-4 py-2">Supplier</th>
                            <th className="px-4 py-2">Unit Price</th>
                            <th className="px-4 py-2">Total</th>
                            <th className="px-4 py-2">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {values.cash_requisition_items.map((item, index) => (
                            <ItemRows
                              key={index}
                              index={index}
                              item={item}
                              itemList={itemList}
                              supplierList={supplierList}
                              unitsList={unitsList}
                              setFieldValue={setFieldValue}
                              remove={remove}
                            />
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {/* <button
                          type="button"
                          className="btn mt-2"
                          onClick={() =>
                            push({
                              item: "",
                              quantity: 0,
                              unit_price: 0,
                              unit_of_measurement: "",
                              description: "",
                              supplier: "",
                            })
                          }
                        >
                          Add Row
                        </button> */}
                  </>
                )}
              </FieldArray>

              <div className="mt-4 text-sm grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>Subtotal: ₱{subtotal.toFixed(2)}</div>
                <div>VAT: ₱{vat.toFixed(2)}</div>
                <div>EWT: ₱{ewt.toFixed(2)}</div>
                {/* <div className="font-bold">
                  Grand Total: ₱{grandTotal.toFixed(2)}
                </div> */}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 text-center uppercase">
                <div>
                  <strong className="text-xs dark:text-white">Discount</strong>
                  <Field
                    type="number"
                    name="discount"
                    className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                  />
                </div>
                <div>
                  <strong className="text-xs dark:text-white">VAT %</strong>
                  <Field
                    type="number"
                    name="vat_percentage"
                    className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                  />
                </div>
                <div>
                  <strong className="text-xs dark:text-white">EWT %</strong>
                  <Field
                    type="number"
                    name="less_ewt"
                    className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                  />
                </div>
                <div>
                  <strong className="text-xs dark:text-white">
                    Grand Total
                  </strong>
                  <input
                    type="text"
                    value={grandTotal.toFixed(2)}
                    readOnly
                    className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                  />
                </div>
              </div>

              <div className="modal-action mt-6">
                <button type="submit" className="btn text-black uppercase">
                  update
                </button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </>
  );
};

export default EditCash;
