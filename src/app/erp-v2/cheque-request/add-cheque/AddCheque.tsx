"use client";
import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Formik, Form, Field, FieldArray, FormikHelpers } from "formik";

import { fetchCashRequest } from "@/api/cash-request/fetchCashRequest";
import { fetchUserLists } from "@/api/cash-request/fetchUsers";
import { AddCheques, registerCheque } from "@/api/cheque-request/CreateCheque";
import ChequeItemRow from "./_components/ChequeItemRow";

interface ChequeRequisitionItem {
  id: number;
  serial_no: string;
  cash_requisition: number;
  date_purchase: string;
  description: string;
  amount: number;
  cheque_no: string;
  remark: string;
}

// interface ChequeFormValues {
//   cheque_requisition_items: ChequeRequisitionItem[];
//   name_of_organization: string;
//   payable_to: string;
//   address: string;
//   purpose: string;
//   requested_by: number;
//   cheque_no: string;
//   date_requested: string;
//   serial_no: string;
// }

const AddCheque: React.FC = () => {
  const queryClient = useQueryClient();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { data: usersList } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUserLists,
  });

  const { data: cashRecords, isLoading: isCashLoading } = useQuery({
    queryKey: ["cashRecords"],
    queryFn: fetchCashRequest,
  });

  const userDropdownOptions = useMemo(() => {
    return (
      usersList?.map((user) => ({
        value: user.id,
        label: user.full_name,
      })) ?? []
    );
  }, [usersList]);

  const cashRecordOptions = useMemo(() => {
    return (
      cashRecords?.map((cash) => (
        <option key={cash.id} value={JSON.stringify(cash)}>
          {cash.serial_no}
        </option>
      )) ?? []
    );
  }, [cashRecords]);

  const { mutate: registerChequeRequest } = useMutation({
    mutationFn: registerCheque,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cheque"] });
    },
    onError: (error) => {
      console.error("Error during cheque registration:", error);
    },
  });

  const handleSubmit = async (
    values: AddCheques,
    { resetForm, setSubmitting }: FormikHelpers<AddCheques>
  ) => {
    try {
      setIsLoading(true);
      await registerChequeRequest(values);
      setShowSuccess(true);
      resetForm();
      setTimeout(() => {
        setIsLoading(false);
        window.location.href = "/erp-v2/cheque-request";
      }, 2000);
    } catch (error) {
      console.error("Submission failed:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const initialValues: AddCheques = {
    cheque_requisition_items: [],
    name_of_organization: "",
    payable_to: "",
    address: "",
    purpose: "",
    requested_by: 0,
    cheque_no: "",
    date_requested: "",
  };

  return (
    <div>
      {showSuccess && (
        <div
          role="alert"
          className={`alert alert-success fixed top-5 right-5 shadow-lg z-50 w-fit mb-2 transition-opacity duration-500 ${
            isLoading ? "opacity-100" : "opacity-100"
          }`}
        >
          {isLoading ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : (
            <svg
              className="h-6 w-6 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4"
              />
            </svg>
          )}
          <span>{isLoading ? "Submitting..." : "Submitted successfully!"}</span>
        </div>
      )}

      <Link
        className="btn bg-white text-black uppercase mb-2"
        href="/erp-v2/cheque-request/"
      >
        Back to cheque request list
      </Link>

      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        {({ values }) => (
          <FieldArray name="cheque_requisition_items">
            {({ push, remove }) => {
              const handleAddCashRecord = (value: string) => {
                if (!value) return;
                try {
                  const parsed = JSON.parse(value);
                  const newItem: ChequeRequisitionItem = {
                    id: parsed.id,
                    serial_no: parsed.serial_no,
                    cash_requisition: parsed.id,
                    date_purchase: parsed.date_requested,
                    description: parsed.special_instructions,
                    amount: parsed.grand_total,
                    cheque_no: "",
                    remark: "",
                  };
                  push(newItem); // Immediate Formik-safe update
                } catch (e) {
                  console.error("Invalid record selected", e);
                }
              };

              const formFields = [
                {
                  name: "serial_no",
                  type: "select",
                  label: "Set Serial #",
                },
                {
                  name: "cash_record",
                  type: "custom",
                  label: "Cash Record",
                  component: (
                    <select
                      className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm mt-1"
                      onChange={(e) => handleAddCashRecord(e.target.value)}
                    >
                      <option value="">Select Cash Record</option>
                      {isCashLoading ? (
                        <option>Loading...</option>
                      ) : (
                        cashRecordOptions
                      )}
                    </select>
                  ),
                },
                {
                  name: "date_requested",
                  type: "date",
                  label: "Date",
                },
                {
                  name: "name_of_organization",
                  type: "text",
                  label: "Name of Organization",
                },
                // {
                //   name: "cheque_no",
                //   type: "text",
                //   label: "Cheque No",
                // },
                {
                  name: "payable_to",
                  type: "text",
                  label: "Payable To",
                },
                {
                  name: "address",
                  type: "text",
                  label: "Address",
                },
                {
                  name: "purpose",
                  type: "text",
                  label: "Purpose",
                },
                {
                  name: "requested_by",
                  type: "select",
                  label: "Requested By",
                  options: userDropdownOptions,
                },
              ];

              return (
                <Form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-8 gap-3">
                    {formFields.map((item) => (
                      <div
                        key={item.name || item.label}
                        className="dark:text-white"
                      >
                        <label
                          htmlFor={item.name}
                          className="block text-sm font-bold text-gray-700 dark:text-white dark:bg-gray-dark  uppercase"
                        >
                          {item.label}
                        </label>

                        {item.type === "select" ? (
                          <Field
                            as="select"
                            id={item.name}
                            name={item.name}
                            className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                          >
                            <option value="">Select {item.label}</option>
                            {item.name === "serial_no"
                              ? values.cheque_requisition_items?.map(
                                  (record) => (
                                    <option
                                      key={record.id}
                                      value={record.id.toString()}
                                    >
                                      {record.serial_no}
                                    </option>
                                  )
                                )
                              : item.options?.map((option) => (
                                  <option
                                    key={option.value}
                                    value={option.value}
                                  >
                                    {option.label}
                                  </option>
                                ))}
                          </Field>
                        ) : item.type === "custom" ? (
                          item.component
                        ) : (
                          <Field
                            type={item.type}
                            id={item.name}
                            name={item.name}
                            className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
                    <table
                      style={{ width: "100%" }}
                      className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg"
                    >
                      <thead className="bg-white text-black  border-b-gray-400">
                        <tr className="text-sm font-medium text-center uppercase">
                          <th>Serial No</th>
                          <th>Date</th>
                          <th>Description</th>
                          <th>Amount</th>
                          <th>Cheque No</th>
                          <th>Remark</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {values.cheque_requisition_items.length > 0 ? (
                          values.cheque_requisition_items.map((_, index) => (
                            <ChequeItemRow
                              key={index}
                              index={index}
                              remove={remove}
                            />
                          ))
                        ) : (
                          <tr>
                            <td colSpan={7} className="text-center py-2">
                              No items yet
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                  <div className="text-right mt-4 font-bold text-lg">
                    Total: ₱
                    {values.cheque_requisition_items
                      .reduce((sum, item) => sum + Number(item.amount || 0), 0)
                      .toFixed(2)}
                  </div>

                  <div className="modal-action mt-4">
                    <Link
                      className="btn bg-white text-black uppercase"
                      href="/erp-v2/cheque-request/"
                    >
                      Back
                    </Link>
                    <button type="submit" className="btn  uppercase">
                      Submit
                    </button>
                  </div>
                </Form>
              );
            }}
          </FieldArray>
        )}
      </Formik>
    </div>
  );
};

export default AddCheque;
