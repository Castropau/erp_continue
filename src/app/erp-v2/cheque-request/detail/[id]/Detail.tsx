"use client";
import React, { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { Field, Form, Formik } from "formik";
import { ChequeId, fetchChequeById } from "@/api/cheque-request/fetchChequeId";
import { fetchUserLists } from "@/api/cheque-request/fetchUsersCheque";
import {
  fetchCashRequest,
  RequisitionCashOptions,
} from "@/api/cheque-request/fetchCashRequest";
import { ChequeUpdate, updateCheque } from "@/api/cheque-request/updateCheque";
import LoadingSpinner from "@/components/Loading/LoadingSpinner";
import NotFound from "@/components/Error/NotFound";

function Detail() {
  const [cheque, setCheque] = useState<ChequeId | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [rows, setRows] = useState<Row[]>([]);
  const [selectedCashRecord, setSelectedCashRecord] =
    useState<RequisitionCashOptions | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const pathname = usePathname();
  const id = pathname?.split("/").pop();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (id) {
      fetchChequeById(id as string)
        .then((data) => {
          setCheque(data);
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    }
  }, [id]);
  console.log(selectedCashRecord);
  const { data } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUserLists,
  });
  const { data: cashRecords } = useQuery({
    queryKey: ["cashRecords"],
    queryFn: fetchCashRequest,
  });

  const { mutate: updatedCheque } = useMutation({
    mutationFn: (data: ChequeUpdate) => updateCheque(cheque!.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cheque", id] });
      queryClient.invalidateQueries({ queryKey: ["cheque"] });
    },
    onError: (error) => console.error("Error updating cheque:", error),
  });

  interface Row {
    id: number;
    cash_requisition: number;
    serial_no: string;
    date_of_purchase: string;
    // date_requested: string;
    description: string;
    amount: number;
    // requested_by: string;
    cheque_number: string;
    remarks: string;
  }

  const handleAddRow = (cashRequisitionId: number) => {
    const selectedCashRecord = cashRecords?.find(
      (item) => item.id === cashRequisitionId
    );
    if (selectedCashRecord) {
      setRows((prevRows) => [
        ...prevRows,
        {
          id: selectedCashRecord.id,
          cash_requisition: selectedCashRecord.id,
          serial_no: selectedCashRecord.serial_no,
          date_of_purchase: selectedCashRecord.date_requested,
          date_requested: selectedCashRecord.date_requested,
          description: selectedCashRecord.special_instructions,
          amount: Number(selectedCashRecord.grand_total),
          requested_by: selectedCashRecord.requested_by,
          cheque_number: "",
          remarks: "",
        },
      ]);
      setSelectedCashRecord(selectedCashRecord);
    }
  };

  const handleRemoveRow = (rowId: number) => {
    setRows((prevRows) => prevRows.filter((row) => row.id !== rowId));
    setCheque((prevCheque) => {
      if (!prevCheque) return null;
      return {
        ...prevCheque,
        cheque_requisition_items: prevCheque.cheque_requisition_items.filter(
          (item) => item.id !== rowId
        ),
      };
    });
  };

  const userOptions = useMemo(() => {
    return (
      data?.map((user) => (
        <option key={user.id} value={user.id}>
          {user.full_name}
        </option>
      )) || []
    );
  }, [data]);

  const cashRecordOptions = useMemo(() => {
    return (
      cashRecords?.map((cash) => (
        <option key={cash.id} value={cash.id}>
          {cash.serial_no}
        </option>
      )) || []
    );
  }, [cashRecords]);
  // const openPdfWindow = () => {
  //   const newWindow = window.open(`/print-cheque/${id}`, "_blank");
  //   if (newWindow) {
  //     newWindow.focus();
  //   }
  // };
  // const combinedChequeItems = useMemo(() => {
  //   return [...(cheque?.cheque_requisition_items || []), ...rows];
  // }, [cheque?.cheque_requisition_items, rows]);

  const allTableRows = useMemo(() => {
    return [...(cheque?.cheque_requisition_items || []), ...rows];
  }, [cheque?.cheque_requisition_items, rows]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div>{error}</div>;
  if (!cheque) return <NotFound />;

  return (
    <div className="p-4">
      {showSuccess && (
        <div className="mb-4 p-3 rounded bg-green-100 text-green-800">
          Updated successfully!
        </div>
      )}

      <div className="flex justify-start mb-4 gap-2">
        <Link href="/erp-v2/cheque-request">
          <button className="btn uppercase">Back to List</button>
        </Link>
        <button
          className="btn uppercase"
          onClick={() => setIsEditing((prev) => !prev)}
        >
          {isEditing ? "Cancel" : "Edit"}
        </button>
      </div>

      <Formik
        initialValues={{
          serial_no: cheque.serial_no || "",
          purpose: cheque.purpose || "",
          address: cheque.address || "",
          payable_to: cheque.payable_to || "",
          name_of_organization: cheque.name_of_organization || "",
          requested_by: cheque.requested_by?.id || 0,
          date_requested: cheque.date_requested || "",
          remarks: cheque.remarks || "",
          cheque_requisition_items: cheque.cheque_requisition_items,
        }}
        enableReinitialize
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const updatedChequeItems = [
              ...cheque.cheque_requisition_items,
              ...rows.map((row) => ({
                ...row,
                date_of_purchase: row.date_of_purchase,
                cheque_number: row.cheque_number,
                remarks: row.remarks,
              })),
            ];
            const updatedValues = {
              ...values,
              cheque_no: cheque.cheque_no,
              cheque_requisition_items: updatedChequeItems,
            };
            setIsLoading(true);
            await updatedCheque(updatedValues);
            setShowSuccess(true);
            setTimeout(() => {
              setIsLoading(false);
              window.location.href = "/erp-v2/cheque-request";
            }, 2000);
          } catch (err) {
            console.error("Update error", err);
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({}) => (
          <Form>
            <div className="grid grid-cols-1 sm:grid-cols-8 gap-4 mb-2">
              <div>
                <label className="font-bold uppercase">Requested By</label>
                <Field
                  as="select"
                  name="requested_by"
                  disabled={!isEditing}
                  className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                >
                  {userOptions}
                </Field>
              </div>
              {isEditing && (
                <div>
                  <label className="font-bold uppercase">Cash Record</label>
                  {/* {isEditing && ( */}
                  <select
                    className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                    onChange={(e) => handleAddRow(Number(e.target.value))}
                  >
                    <option value="">Select</option>
                    {cashRecordOptions}
                  </select>
                </div>
              )}
              {[
                { name: "serial_no", label: "Serial No" },
                { name: "purpose", label: "Purpose" },
                { name: "payable_to", label: "Payable To" },
                { name: "name_of_organization", label: "Organization" },
                { name: "address", label: "Address" },
                { name: "date_requested", label: "Date", type: "date" },
              ].map(({ name, label, type }) => (
                <div key={name}>
                  <label className="font-bold uppercase">{label}</label>
                  <Field
                    type={type || "text"}
                    name={name}
                    className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                    readOnly={!isEditing}
                  />
                </div>
              ))}

              {/* {isEditing && (
              <div className="col-span-full text-right">
                <button type="submit" className="btn btn-primary">
                  {isLoading ? "Updating..." : "Update"}
                </button>
              </div>
            )} */}
              {/* </Form>
        )}
      </Formik> */}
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
                    <th>Remarks</th>
                    {isEditing && <th>Action</th>}
                  </tr>
                </thead>
                <tbody>
                  {allTableRows.map((row, index) => (
                    <tr
                      key={row.id}
                      className={`transition-colors duration-300 ease-in-out ${
                        index % 2 === 0
                          ? "bg-gray-50 dark:bg-gray-800"
                          : "bg-white dark:bg-gray-900"
                      } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
                    >
                      <td className="w-full border border-gray-200  text-center p-1 rounded">
                        {row.serial_no}
                      </td>
                      <td className="w-full border border-gray-200  text-center p-1 rounded">
                        {isEditing ? (
                          <input
                            type="text"
                            className="w-full border border-gray-200  text-center p-1 rounded"
                            value={row.date_of_purchase}
                            onChange={(e) => {
                              const updated = {
                                ...row,
                                date_of_purchase: e.target.value,
                              };
                              setRows((prev) =>
                                prev.map((r) => (r.id === row.id ? updated : r))
                              );
                            }}
                          />
                        ) : (
                          row.date_of_purchase
                        )}
                      </td>
                      <td className="w-full border border-gray-200  text-center p-1 rounded">
                        {row.description}
                      </td>
                      <td className="w-full border border-gray-200  text-center p-1 rounded">
                        {row.amount.toLocaleString()}
                      </td>
                      <td className="w-full border border-gray-200  text-center p-1 rounded">
                        {isEditing ? (
                          <input
                            value={row.cheque_number}
                            onChange={(e) => {
                              const updated = {
                                ...row,
                                cheque_number: e.target.value,
                              };
                              setRows((prev) =>
                                prev.map((r) => (r.id === row.id ? updated : r))
                              );
                            }}
                            className="w-full border border-gray-200  text-center p-1 rounded"
                          />
                        ) : (
                          row.cheque_number
                        )}
                      </td>
                      <td className="w-full border border-gray-200  text-center p-1 rounded">
                        {isEditing ? (
                          <input
                            value={row.remarks}
                            onChange={(e) => {
                              const updated = {
                                ...row,
                                remarks: e.target.value,
                              };
                              setRows((prev) =>
                                prev.map((r) => (r.id === row.id ? updated : r))
                              );
                            }}
                            className="w-full border border-gray-200  text-center p-1 rounded"
                          />
                        ) : (
                          row.remarks
                        )}
                      </td>
                      {isEditing && (
                        <td>
                          <div className="flex justify-center">
                            <button
                              onClick={() => handleRemoveRow(row.id)}
                              className="text-red-600 hover:underline uppercase hover:cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {isEditing && (
              <div className="col-span-full text-right">
                <button type="submit" className="btn uppercase mt-2">
                  {isLoading ? "Updating..." : "Update"}
                </button>
              </div>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default Detail;
