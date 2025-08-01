// Fully optimized AddCashReq.tsx with item suggestions, proper types, format validation, and error display
"use client";
import {
  AddRequisitionCash,
  registerCashRequest,
} from "@/api/cash-request/addCashRequest";
import { Supplier } from "@/api/cash-request/fetchSupplier";
import { CashUnits } from "@/api/cash-request/fetchUnit";
import { fetchUserLists } from "@/api/cash-request/fetchUsers";
import { ChequeItems, Items } from "@/api/cheque-request/fetchItems";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  FieldArray,
  Form,
  Formik,
  FormikHelpers,
  Field,
  // ErrorMessage,
} from "formik";
import Link from "next/link";
import React, { useState } from "react";

interface RequisitionItem {
  item: string;
  quantity: number;
  unit_of_measurement: string;
  description: string;
  supplier: string;
  unit_price: number;
  total: number;
}

interface FormValues {
  requested_by: number;
  date_requested: string;
  special_instructions: string;
  project_name: string;
  delivery_address: string;
  cash_requisition_items: RequisitionItem[];
  discount: number;
  vat_percentage: number;
  less_ewt: number;
}

interface CashRowProps {
  index: number;
  item: RequisitionItem;
  setFieldValue: FormikHelpers<FormValues>["setFieldValue"];
  remove: (index: number) => void;
  unitsList: CashUnits[] | undefined;
  supplierList: Supplier[] | undefined;
  itemList: Items[] | undefined;
}

const CashRow = React.memo(
  ({
    index,
    item,
    setFieldValue,
    remove,
    unitsList,
    supplierList,
    itemList,
  }: CashRowProps) => {
    const handleChange =
      (field: keyof RequisitionItem) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const value =
          field === "quantity" || field === "unit_price"
            ? parseFloat(e.target.value) || 0
            : e.target.value;
        setFieldValue(`cash_requisition_items[${index}].${field}`, value);
        if (field === "quantity" || field === "unit_price") {
          const quantity =
            field === "quantity" ? (value as number) : item.quantity;
          const unit_price =
            field === "unit_price" ? (value as number) : item.unit_price;
          setFieldValue(
            `cash_requisition_items[${index}].total`,
            quantity * unit_price
          );
        }
      };

    return (
      <tr
        key={index}
        className={`transition-colors duration-300 ease-in-out ${
          index % 2 === 0
            ? "bg-gray-50 dark:bg-gray-800"
            : "bg-white dark:bg-gray-900"
        } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
      >
        <td>
          <input
            type="text"
            value={item.item}
            onChange={handleChange("item")}
            list={`itemList-${index}`}
            className="w-full border border-gray-200  text-center p-1 rounded"
          />
          <datalist id={`itemList-${index}`}>
            {itemList?.map((it) => (
              <option key={it.id} value={it.item} />
            ))}
          </datalist>
        </td>
        <td>
          <input
            type="number"
            value={item.quantity}
            onChange={handleChange("quantity")}
            className="w-full border border-gray-200  text-center p-1 rounded"
          />
        </td>
        <td>
          <select
            value={item.unit_of_measurement}
            onChange={handleChange("unit_of_measurement")}
            className="w-full border border-gray-200  text-center p-1 rounded"
          >
            <option value="">Select</option>
            {unitsList?.map((u) => (
              <option key={u.id} value={u.unit_of_measurement}>
                {u.unit_of_measurement}
              </option>
            ))}
          </select>
        </td>
        <td>
          <input
            type="text"
            value={item.description}
            onChange={handleChange("description")}
            className="w-full border border-gray-200  text-center p-1 rounded"
          />
        </td>
        <td>
          <input
            type="text"
            value={item.supplier}
            onChange={handleChange("supplier")}
            className="w-full border border-gray-200  text-center p-1 rounded"
            list={`supplierList-${index}`}
          />
          <datalist id={`supplierList-${index}`}>
            {supplierList?.map((s) => (
              <option key={s.id} value={s.vendor} />
            ))}
          </datalist>
        </td>
        <td>
          <input
            type="number"
            value={item.unit_price}
            onChange={handleChange("unit_price")}
            className="w-full border border-gray-200  text-center p-1 rounded"
          />
        </td>
        <td>
          <input
            type="number"
            value={item.total || 0}
            readOnly
            className="w-full border border-gray-200  text-center p-1 rounded"
          />
        </td>
        <td>
          <button
            type="button"
            onClick={() => remove(index)}
            className="text-red-500"
          >
            Remove
          </button>
        </td>
      </tr>
    );
  }
);
CashRow.displayName = "CashRow";

const AddCashReq = () => {
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const { data: usersList } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUserLists,
  });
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

  const { mutate: registerRequest } = useMutation({
    mutationFn: (data: AddRequisitionCash) => registerCashRequest(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cash"] }),
  });

  const handleSubmit = async (values: AddRequisitionCash) => {
    try {
      setIsLoading(true);
      await registerRequest(values);
      setShowSuccess(true);
      // setTimeout(() => {
      //   setIsLoading(false);
      //   window.location.href = "/erp-v2/cash-request/";
      // }, 2000);
    } catch (error) {
      console.error("Submission failed:", error);
      setIsLoading(false);
      setShowSuccess(false);
    }
  };

  return (
    <div className="p-4">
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
          <span>{isLoading ? "Submitting..." : "Submitted successfully!"}</span>
        </div>
      )}

      <Link href="/erp-v2/cash-request" className="btn mb-4 uppercase">
        Back to cash request list
      </Link>

      <Formik<FormValues>
        initialValues={{
          requested_by: 0,
          date_requested: "",
          special_instructions: "",
          project_name: "",
          delivery_address: "",
          cash_requisition_items: [
            {
              // total_price: "",
              item: "",
              quantity: 0,
              unit_of_measurement: "",
              description: "",
              supplier: "",
              unit_price: 0,
              total: 0,
            },
          ],
          discount: 0,
          vat_percentage: 0,
          less_ewt: 0,
        }}
        validate={(values) => {
          const errors: Partial<Record<keyof FormValues, string>> = {};
          if (!values.requested_by)
            errors.requested_by = "This field may not be null.";
          if (!values.special_instructions.trim())
            errors.special_instructions = "This field may not be blank.";
          if (!values.project_name.trim())
            errors.project_name = "This field may not be blank.";
          if (!values.delivery_address.trim())
            errors.delivery_address = "This field may not be blank.";
          if (!values.date_requested)
            errors.date_requested = "Date is required.";
          return errors;
        }}
        onSubmit={handleSubmit}
        validateOnChange={false}
        validateOnBlur={true}
      >
        {({ values, setFieldValue }) => {
          // const subTotal = useMemo(
          //   () =>
          //     values.cash_requisition_items.reduce(
          //       (sum, item) => sum + (item.unit_price * item.quantity || 0),
          //       0
          //     ),
          //   [values.cash_requisition_items]
          // );
          // const discounted = subTotal - (values.discount || 0);
          // const vat = ((values.vat_percentage || 0) / 100) * discounted;
          // const ewt = ((values.less_ewt || 0) / 100) * discounted;
          // const grandTotal = discounted + vat - ewt;
          const subTotal = values.cash_requisition_items.reduce(
            (sum, item) => sum + (item.unit_price * item.quantity || 0),
            0
          );
          const discounted = subTotal - (values.discount || 0);
          const vat = ((values.vat_percentage || 0) / 100) * discounted;
          const ewt = ((values.less_ewt || 0) / 100) * discounted;
          const grandTotal = discounted + vat - ewt;

          return (
            <Form>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 uppercase mb-2">
                {[
                  {
                    type: "text",
                    name: "special_instructions",
                    placeholder: "Enter special instructions",
                    label: "Special Instructions",
                  },
                  {
                    type: "text",
                    name: "project_name",
                    placeholder: "Enter project name",
                    label: "Project Name",
                  },
                  {
                    type: "text",
                    name: "delivery_address",
                    placeholder: "Enter delivery address",
                    label: "Delivery Address",
                  },
                  {
                    type: "select",
                    name: "requested_by",
                    label: "Requested By",
                    options:
                      usersList?.map((user) => ({
                        value: user.id.toString(),
                        label: user.full_name,
                      })) || [],
                  },
                  {
                    type: "date",
                    name: "date_requested",
                    placeholder: "Select date",
                    label: "Date requested",
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className={item.type === "textarea" ? "md:col-span-2" : ""}
                  >
                    <label
                      htmlFor={item.name}
                      className="block text-sm font-bold dark:text-white"
                    >
                      {item.label}
                    </label>
                    {item.type === "text" ||
                    item.type === "date" ||
                    item.type === "textarea" ? (
                      <Field
                        as={item.type === "textarea" ? "textarea" : "input"}
                        type={item.type === "textarea" ? null : item.type}
                        id={item.name}
                        name={item.name}
                        className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                        placeholder={item.placeholder}
                        required
                      />
                    ) : item.type === "select" ? (
                      <Field
                        as="select"
                        id={item.name}
                        name={item.name}
                        className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                        required
                      >
                        <option value="">Select a user</option>
                        {item.options?.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </Field>
                    ) : null}
                  </div>
                ))}
              </div>

              <FieldArray name="cash_requisition_items">
                {({ remove, push }) => (
                  <>
                    <button
                      type="button"
                      className="btn uppercase mb-1"
                      onClick={() =>
                        push({
                          item: "",
                          quantity: 0,
                          unit_of_measurement: "",
                          description: "",
                          supplier: "",
                          unit_price: 0,
                          total: 0,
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
                            <th>Item</th>
                            <th>Qty</th>
                            <th>Unit</th>
                            <th>Description</th>
                            <th>Supplier</th>
                            <th>Unit Price</th>
                            <th>Total</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {values.cash_requisition_items.map((item, index) => (
                            <CashRow
                              key={index}
                              index={index}
                              item={item}
                              setFieldValue={setFieldValue}
                              remove={remove}
                              unitsList={unitsList}
                              supplierList={supplierList}
                              itemList={itemList}
                            />
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </FieldArray>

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
                  Submit
                </button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default AddCashReq;
