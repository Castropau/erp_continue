"use client";
import { AddDelivery } from "@/api/delivery_receipt/addDelivery";
import { fetchReleasedBy } from "@/api/delivery_receipt/fetchReleased";
import { fetchSalesmanBy } from "@/api/delivery_receipt/fetchSalesman";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Formik, Form, FastField } from "formik";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import { TableRow } from "./_components/TableRow";

const Add = () => {
  const queryClient = useQueryClient();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    mutate: registerQuotation,
    // isError,
    // error,
  } = useMutation({
    mutationFn: (data: AddDelivery) => AddDelivery(data),
    onSuccess: () => {
      console.log("delivery registered successfully");
      queryClient.invalidateQueries({ queryKey: ["delivery"] });
      //   setShowRegisterModal(false);
    },
    onError: (error) => {
      console.error("Registration error:", error);
    },
  });
  // const [rows, setRows] = useState([{ no: 1, quantity: "", description: "" }]);

  // const handleAddRow = () => {
  //   setRows([...rows, { no: rows.length + 1, quantity: "", description: "" }]);
  // };

  // const handleRemoveRow = (index: number) => {
  //   const newRows = rows.filter((_, i) => i !== index);
  //   setRows(newRows);
  // };
  // const handleAddRow = useCallback(() => {
  //   setRows((prevRows) => [
  //     ...prevRows,
  //     { no: prevRows.length + 1, quantity: "", description: "" },
  //   ]);
  // }, []);
  const handleAddRow = React.useCallback(() => {
    setRows((prevRows) => [
      ...prevRows,
      { no: prevRows.length + 1, quantity: "", description: "" },
    ]);
  }, []);

  // const handleRemoveRow = useCallback((index: number) => {
  //   setRows((prevRows) =>
  //     prevRows
  //       .filter((_, i) => i !== index)
  //       .map((row, i) => ({
  //         ...row,
  //         no: i + 1, // re-index rows
  //       }))
  //   );
  // }, []);
  const { data: ReleasedData } = useQuery({
    queryKey: ["released"],
    queryFn: fetchReleasedBy, // Assume fetchDepartmentsList is an API call to fetch departments (projects)
  });
  const { data: SalesmanData } = useQuery({
    queryKey: ["sales"],
    queryFn: fetchSalesmanBy, // Assume fetchDepartmentsList is an API call to fetch departments (projects)
  });

  const memoizedSalesmanOptions = useMemo(
    () =>
      SalesmanData?.map((user) => ({
        value: user.id.toString(),
        label: user.full_name,
      })) || [],
    [SalesmanData]
  );

  const memoizedReleasedOptions = useMemo(
    () =>
      ReleasedData?.map((user) => ({
        value: user.id.toString(),
        label: user.full_name,
      })) || [],
    [ReleasedData]
  );

  interface Item {
    quantity: number;
    description: string;
  }
  interface FormValues {
    terms: string;
    po_no: string;
    or_no: string;
    salesman: string;
    approved_by: string;
    released_by: string;
    date: string;
    date_released: string;
    delivered_to: string;
    tin: string;
    business_style: string;
    address: string;
    note: string;
    items: Item[];
  }
  const initialValues: FormValues = useMemo(
    () => ({
      terms: "",
      po_no: "",
      or_no: "",
      salesman: "",
      approved_by: "",
      released_by: "",
      date: "",
      date_released: "",
      delivered_to: "",
      tin: "",
      business_style: "",
      address: "",
      note: "",
      items: [{ quantity: 0, description: "" }],
    }),
    []
  );
  const [rows, setRows] = React.useState<
    { no: number; quantity: string; description: string }[]
  >([{ no: 1, quantity: "", description: "" }]);

  // const handleQuantityChange = (index: number, value: string) => {
  //   setRows((prevRows) => {
  //     const newRows = [...prevRows];
  //     newRows[index] = { ...newRows[index], quantity: value };
  //     return newRows;
  //   });
  // };

  // const handleDescriptionChange = (index: number, value: string) => {
  //   setRows((prevRows) => {
  //     const newRows = [...prevRows];
  //     newRows[index] = { ...newRows[index], description: value };
  //     return newRows;
  //   });
  // };
  const handleQuantityChange = React.useCallback(
    (index: number, value: string) => {
      setRows((prevRows) => {
        const newRows = [...prevRows];
        newRows[index] = { ...newRows[index], quantity: value };
        return newRows;
      });
    },
    []
  );

  const handleDescriptionChange = React.useCallback(
    (index: number, value: string) => {
      setRows((prevRows) => {
        const newRows = [...prevRows];
        newRows[index] = { ...newRows[index], description: value };
        return newRows;
      });
    },
    []
  );

  const handleRemoveRow = React.useCallback((index: number) => {
    setRows((prevRows) => {
      const filtered = prevRows.filter((_, i) => i !== index);
      return filtered.map((row, i) => ({ ...row, no: i + 1 }));
    });
  }, []);

  // const handleAddRow = () => {
  //   setRows((prevRows) => [
  //     ...prevRows,
  //     { no: prevRows.length + 1, quantity: "", description: "" },
  //   ]);
  // };

  // const handleRemoveRow = (index: number) => {
  //   setRows((prevRows) => {
  //     const filtered = prevRows.filter((_, i) => i !== index);
  //     // Re-index 'no' after removal
  //     return filtered.map((row, i) => ({ ...row, no: i + 1 }));
  //   });
  // };

  return (
    <>
      <>
        {/* {showSuccess && (
          <div role="alert" className="alert alert-success">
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
            <span>submitted successfully!</span>
          </div>
        )} */}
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
            <span>
              {isLoading ? "Submitting..." : "Submitted successfully!"}
            </span>
          </div>
        )}
      </>
      <div>
        <Link
          className="btn text-black uppercase"
          href="/erp-v2/delivery-receipt"
        >
          back to delivery receipt
        </Link>
        <Formik
          // initialValues={{
          //   terms: "",
          //   po_no: "",
          //   or_no: "",
          //   salesman: "",
          //   approved_by: "",
          //   released_by: "",
          //   date: "",
          //   date_released: "",
          //   delivered_to: "",
          //   tin: "",
          //   business_style: "",
          //   address: "",
          //   note: "",
          // }}
          initialValues={initialValues}
          // onSubmit={(values, { resetForm }) => {
          //   const deliveryPayload = {
          //     items: rows.map((row, index) => ({
          //       id: 0,
          //       order: `${index + 1}.0`,
          //       quantity: row.quantity,
          //       description: row.description,
          //     })),
          //     date: values.date,
          //     date_released: values.date_released,
          //     created_by: "",
          //     delivered_to: values.delivered_to,
          //     tin: values.tin,
          //     business_style: values.business_style,
          //     address: values.address,
          //     note: values.note,
          //     terms: values.terms,
          //     po_no: values.po_no,
          //     or_no: values.or_no,
          //     salesman: parseInt(values.salesman),
          //     approved_by: parseInt(values.approved_by),
          //     released_by: parseInt(values.released_by),
          //     id: 0,
          //   };
          //   registerQuotation(deliveryPayload);
          //   console.log(deliveryPayload);
          //   resetForm(); // ✅ This clears all form fields
          //   setRows([{ no: 1, quantity: "", description: "" }]);
          // }}
          onSubmit={async (values, { resetForm, setSubmitting }) => {
            const deliveryPayload = {
              items: rows.map((row, index) => ({
                // id: 0,
                order: `${index + 1}.0`,
                quantity: row.quantity,
                description: row.description,
              })),
              date: values.date,
              date_released: values.date_released,
              created_by: "",
              delivered_to: values.delivered_to,
              tin: values.tin,
              business_style: values.business_style,
              address: values.address,
              note: values.note,
              terms: values.terms,
              po_no: values.po_no,
              or_no: values.or_no,
              salesman: parseInt(values.salesman),
              approved_by: parseInt(values.approved_by),
              released_by: parseInt(values.released_by),
              // id: 0,
            };

            try {
              setIsLoading(true);
              await registerQuotation(deliveryPayload); // ⏳ Wait for API call
              console.log("Submitted:", deliveryPayload);

              // setShowSuccess(true); // ✅ Optional: show alert

              resetForm(); // ✅ Clear form fields
              setRows([{ no: 1, quantity: "", description: "" }]); // ✅ Reset dynamic rows
              setShowSuccess(true); // ✅ Optional: show alert
              setTimeout(() => {
                setIsLoading(false);
                // setShowSuccess(false);
                window.location.href = "/erp-v2/delivery-receipt"; // 🔁 Optional redirect
              }, 2000);
            } catch (error) {
              console.error("Submission failed:", error);
              // Optional: show error alert here
            } finally {
              setSubmitting(false);
            }
          }}
        >
          <Form className="py-1 uppercase">
            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6"> */}
            <label htmlFor="" className="dark:text-white">
              Date
            </label>
            <FastField
              type="date"
              id="date"
              name="date"
              className="mt-1 block w-100 border border-gray-300 rounded-md shadow-sm p-2 dark:text-white"
              required
            />
            <div className="grid grid-cols-1 md:grid-cols-6 gap-1">
              {[
                {
                  type: "text",
                  name: "terms",
                  placeholder: "Enter Terms",
                  label: "Terms:",
                },
                {
                  type: "text",
                  name: "or_no",
                  placeholder: "Enter O.R no.",
                  label: "O.R No. ",
                },
                {
                  type: "text",
                  name: "po_no",
                  placeholder: "Enter P.O no.",
                  label: "P.O No. ",
                },
                {
                  type: "select",
                  name: "salesman",
                  label: "Sales man",
                  options:
                    memoizedSalesmanOptions?.map((user) => ({
                      value: user.value.toString(),
                      label: user.label,
                    })) || [],
                },
                {
                  type: "select",
                  name: "approved_by",
                  label: "Approved by",
                  options:
                    memoizedReleasedOptions?.map((user) => ({
                      value: user.value.toString(),
                      label: user.label,
                    })) || [],
                },
                {
                  type: "select",
                  name: "released_by",
                  placeholder: "",
                  label: "Released by",
                  options:
                    memoizedReleasedOptions?.map((user) => ({
                      value: user.value.toString(),
                      label: user.label,
                    })) || [],
                },
              ].map((item) => (
                <div key={item.name} className="mb-1 text-center">
                  <label
                    htmlFor={item.name}
                    className="block text-sm font-medium dark:text-white"
                  >
                    {item.label}
                  </label>
                  {item.type === "select" ? (
                    <FastField
                      as="select"
                      name={item.name}
                      className="bg-gray-50  dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                    >
                      <option value="">Select {item.label}</option>

                      {item.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </FastField>
                  ) : (
                    <FastField
                      type={item.type}
                      id={item.name}
                      name={item.name}
                      className="bg-gray-50  dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                      placeholder={item.placeholder}
                      required
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Column 2: Organization Information */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-1">
              {[
                // {
                //   type: "date",
                //   name: "date",
                //   //   placeholder: "Date:",
                //   label: "Date:",
                // },
                {
                  type: "text",
                  name: "delivered_to",
                  placeholder: "Delivered to",
                  label: "Delivered to",
                },
                {
                  type: "text",
                  name: "tin",
                  placeholder: "TIN:",
                  label: "TIN",
                },
                {
                  type: "text",
                  name: "business_style",
                  placeholder: "Business Style:",
                  label: "Business Style",
                },
                {
                  type: "text",
                  name: "address",
                  placeholder: "address:",
                  label: "address",
                },
                {
                  type: "text",
                  name: "note",
                  placeholder: "NOTE:",
                  label: "NOTE",
                },
                {
                  type: "date",
                  name: "date_released",
                  //   placeholder: "Date:",
                  label: "Date Released:",
                },
              ].map((item) => (
                <div key={item.name} className="mb-1 text-center">
                  <label
                    htmlFor={item.name}
                    className="block text-sm font-medium  dark:text-white"
                  >
                    {item.label}
                  </label>

                  <FastField
                    type={item.type}
                    id={item.name}
                    name={item.name}
                    className="bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                    placeholder={item.placeholder || ""}
                    required
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-start mt-4">
              <button
                type="button"
                onClick={handleAddRow}
                className="bg-white mb-2 uppercase font-bold text-black border border-black px-4 py-2 rounded flex items-center space-x-2"
              >
                <span>Add Row</span>
              </button>
            </div>
            <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
              <table
                style={{ width: "100%" }}
                className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg"
              >
                <thead className="bg-white text-black  border-b-gray-400">
                  <tr className="text-sm font-medium text-center uppercase">
                    <th className=" px-4 py-2">No.</th>
                    <th className=" px-4 py-2">Quantity</th>
                    <th className=" px-4 py-2">Description</th>
                    <th className=" px-4 py-2">Action</th>
                  </tr>
                </thead>
                {/* <tbody>
                  {rows.map((row, index) => (
                    <tr
                      key={index}
                      className={`transition-colors duration-300 ease-in-out ${
                        index % 2 === 0
                          ? "bg-gray-50 dark:bg-gray-800"
                          : "bg-white dark:bg-gray-900"
                      } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
                    >
                      <td className="text-center px-4 py-2">{row.no}</td>
                      <td className=" px-4 py-2">
                        <input
                          type="number"
                          value={row.quantity}
                          onChange={(e) => {
                            const updatedRows = [...rows];
                            updatedRows[index].quantity = e.target.value;
                            setRows(updatedRows);
                          }}
                          className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
                        />
                      </td>
                      <td className=" px-4 py-2">
                        <input
                          type="text"
                          value={row.description}
                          onChange={(e) => {
                            const updatedRows = [...rows];
                            updatedRows[index].description = e.target.value;
                            setRows(updatedRows);
                          }}
                          className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
                        />
                      </td>
                      <td className=" px-4 py-2">
                        <div className="flex justify-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveRow(index)}
                            className="text-xs text-red-700 hover:cursor-pointer hover:underline uppercase dark:text-white"
                          >
                            Remove
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody> */}
                <tbody>
                  {rows.map((row, index) => (
                    <TableRow
                      key={row.no}
                      row={row}
                      index={index}
                      onQuantityChange={handleQuantityChange}
                      onDescriptionChange={handleDescriptionChange}
                      onRemove={handleRemoveRow}
                    />
                  ))}
                </tbody>
              </table>

              {/* <div className="flex justify-start mt-4">
      <button
        type="button"
        onClick={handleAddRow}
        className="bg-white uppercase font-bold text-blue-800 border border-blue-800 px-4 py-2 rounded flex items-center space-x-2"
      >
        <span>Add Row</span>
      </button>
    </div> */}
            </div>
            <div className="modal-action">
              {/* <button type="submit" className="btn uppercase">
      Submit
    </button> */}
              {/* <button className="btn" onClick={() => setShowRegisterModal(false)}>
      Close
    </button> */}
              <Link
                href="/erp-v2/delivery-receipt"
                className="btn text-black uppercase"
              >
                back
              </Link>
              <button type="submit" className="btn uppercase">
                Submit
              </button>
            </div>
          </Form>
        </Formik>
      </div>
    </>
  );
};

export default Add;
