"use client";
// import { updateView } from "@/api/delivery_receipt/updateDelivery";
import { fetchPurchaseId } from "@/api/purchase-order/fetchPurchaseId";
import { UpdateView, updateView } from "@/api/purchase-order/updatePurchase";
import { fetchVendorsList } from "@/api/vendor/fetchVendor";
// import users from "@/app/erp-v2/dashboard/users";
import NotFound from "@/components/Error/NotFound";
import LoadingSpinner from "@/components/Loading/LoadingSpinner";
import { useQuery } from "@tanstack/react-query";
import {
  Formik,
  Form,
  Field,
  FieldArray,
  FastField,
  FormikHelpers,
} from "formik";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
// import TableRow from "../_components/UpdateTable";

const EditPurchase: React.FC = () => {
  const pathname = usePathname();
  const [isEditMode, setIsEditMode] = useState(false); // New state to toggle between edit and view mode
  // const [selectedProject, setSelectedProject] = useState("");
  // const [selectedVendor, setSelectedVendor] = useState<any>(null);
  const [selectedProject, setSelectedProject] = useState<string>(""); // project ID as string
  const [selectedVendor, setSelectedVendor] = useState<Project | null>(null);

  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const id = pathname?.split("/").pop();
  const { data: projects } = useQuery({
    queryKey: ["vendor"],
    queryFn: fetchVendorsList, // Assume fetchDepartmentsList is an API call to fetch departments (projects)
  });
  const {
    data: PurchaseData,
    isLoading: Rloading,
    // isError: ReceiptError,
    error: rerror,
  } = useQuery({
    queryKey: ["purchase", id],
    queryFn: () => fetchPurchaseId(id as string),
    enabled: !!id,
  });

  interface Project {
    id: number;
    vendor: string;
    address?: string;
    contact_number?: string;
    tin?: string;
  }
  interface TableRow {
    item: string;
    description: string;
    unit_price: number;
    quantity: number;
    // total: number;
  }
  interface TableRowProps {
    index: number;
    row: TableRow;
    isEditMode: boolean;
    setFieldValue: (
      field: string,
      value: string | number,
      shouldValidate?: boolean
    ) => void;
    arrayHelpers: {
      remove: (index: number) => void;
    };
  }
  const inputClass =
    "bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm";
  const TableRow: React.FC<TableRowProps> = React.memo(
    ({ index, row, isEditMode, setFieldValue, arrayHelpers }) => {
      return (
        <tr
          key={index}
          className={`transition-colors duration-300 ease-in-out ${
            index % 2 === 0
              ? "bg-gray-50 dark:bg-gray-800"
              : "bg-white dark:bg-gray-900"
          } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
        >
          {["item", "description"].map((field) => (
            <td key={field} className="p-2">
              <FastField
                name={`tableRows[${index}].${field}`}
                className={inputClass}
                disabled={!isEditMode}
              />
            </td>
          ))}
          <td className="p-2">
            <FastField
              name={`tableRows[${index}].unit_price`}
              type="number"
              className={inputClass}
              disabled={!isEditMode}
              onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                const unit_price = parseFloat(e.target.value) || 0;
                const quantity = row.quantity || 0;
                setFieldValue(
                  `tableRows[${index}].total`,
                  unit_price * quantity
                );
              }}
            />
          </td>
          <td className="p-2">
            <FastField
              name={`tableRows[${index}].quantity`}
              type="number"
              className={inputClass}
              disabled={!isEditMode}
              onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                const quantity = parseFloat(e.target.value) || 0;
                const unit_price = row.unit_price || 0;
                setFieldValue(
                  `tableRows[${index}].total`,
                  unit_price * quantity
                );
              }}
            />
          </td>
          <td className="p-2">
            <FastField
              name={`tableRows[${index}].total`}
              type="number"
              readOnly
              className={inputClass}
            />
          </td>
          {isEditMode && (
            <td className="p-2 text-center">
              <button
                type="button"
                onClick={() => arrayHelpers.remove(index)}
                className="text-xs text-red-700 hover:cursor-pointer hover:underline uppercase dark:text-white"
              >
                Remove
              </button>
            </td>
          )}
        </tr>
      );
    }
  );
  TableRow.displayName = "TableRow";

  interface FormValues {
    project: string;
    address: string;
    contact_number: string;
    tin: string;
    vendor: number | string;
    terms: string;
    discount: number;
    // discount_input: string;
    vat_percentage: number;
    sub_total: string;
    tableRows: TableRow[];
  }
  if (Rloading) {
    return <LoadingSpinner />;
  }

  if (rerror) {
    return <NotFound />;
  }
  return (
    <div>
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
      <div className="flex justify-start gap-2">
        <Link
          className="btn text-black uppercase"
          href="/erp-v2/purchase-order"
        >
          back to purchase order
        </Link>
        {isEditMode ? (
          <button
            onClick={() => setIsEditMode(!isEditMode)} // Switch to readonly mode
            className="btn text-black uppercase"
          >
            Cancel
          </button>
        ) : (
          <button
            onClick={() => setIsEditMode(true)} // Switch to editable mode
            className="btn text-black uppercase"
          >
            Edit
          </button>
        )}
      </div>
      <Formik<FormValues>
        initialValues={{
          project: PurchaseData?.to_vendor?.vendor || "",

          address: PurchaseData?.to_vendor?.address || "",
          contact_number: PurchaseData?.to_vendor?.contact_number || "",
          tin: PurchaseData?.to_vendor?.tin || "",
          vendor: PurchaseData?.to_vendor.id || "",
          terms: PurchaseData?.terms || "",
          discount: PurchaseData?.discount || 0,
          vat_percentage: PurchaseData?.vat_percentage || 0,
          sub_total: PurchaseData?.sub_total || "",
          tableRows: PurchaseData?.items || [
            {
              item: "",
              description: "",
              unit_price: 0,
              quantity: 0,
            },
          ],
          // notesRows: [{ note: "" }],
        }}
        enableReinitialize={true}
        // onSubmit={async (values, { setSubmitting }) => {
        //   const updatedData: UpdateView = {
        //     vendor: Number(values.vendor),
        //     to_vendor: values.project,
        //     terms: values.terms,
        //     discount: values.discount,
        //     vat_percentage: values.vat_percentage,
        //     items: values.tableRows.map((item) => ({
        //       ...item,
        //       unit_price: Number(item.unit_price),
        //       quantity: item.quantity,
        //     })),
        //   };

        //   try {
        //     setIsLoading(true);
        validateOnChange={false}
        validateOnBlur={true}
        onSubmit={async (
          values,
          { setSubmitting }: FormikHelpers<FormValues>
        ) => {
          const updatedData: UpdateView = {
            vendor: Number(values.vendor),
            to_vendor: values.project,
            terms: values.terms,
            discount: values.discount,
            vat_percentage: values.vat_percentage,
            items: values.tableRows.map((item) => ({
              ...item,
              unit_price: Number(item.unit_price),
              quantity: item.quantity,
            })),
          };
          try {
            setIsLoading(true);
            const res = await updateView(id as string, updatedData);
            console.log("Successfully updated:", res);
            console.log(values.vendor);

            setShowSuccess(true); // ✅ Show success alert
            setTimeout(() => {
              setIsLoading(false);
              window.location.href = "/erp-v2/purchase-order"; // 🔁 Optional redirect
            }, 2000);
          } catch (err) {
            console.error("Update failed:", err);
            // Optional: show error alert here
          } finally {
            setSubmitting(false);
          }

          console.log("Updated data sent:", updatedData);
        }}
      >
        {({ values, setFieldValue }) => {
          // Calculate total expenses and cash from accounting
          const totalExpenses = values.tableRows.reduce(
            (acc, row) => acc + (row.unit_price * row.quantity || 0),
            0
          );
          // const vatValue = useMemo(() => {
          //   const vatPercentage = (values.vat_percentage || 0) / 100;
          //   return totalExpenses * vatPercentage;
          // }, [values.tableRows, values.vat_percentage]);

          // const grandTotal = useMemo(() => {
          //   return totalExpenses + vatValue - (values.discount || 0);
          // }, [totalExpenses, vatValue, values.discount]);

          return (
            <Form className="py-1">
              {!isEditMode && (
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                  {isEditMode && selectedVendor && (
                    <div className="mb-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Company
                      </label>

                      <Field
                        as="select"
                        name="project"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        disabled={!isEditMode}
                        value={selectedProject} // <-- use selectedProject here as the select's current value
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                          const vendorId = e.target.value;
                          setSelectedProject(vendorId); // update selectedProject state
                          setFieldValue("project", vendorId);
                          setFieldValue("vendor", vendorId);

                          const selected =
                            projects?.find(
                              (v) => v.id.toString() === vendorId
                            ) || null;
                          setSelectedVendor(selected);

                          if (selected) {
                            setFieldValue("address", selected.address || "");
                            setFieldValue(
                              "contact_number",
                              selected.contact_number || ""
                            );
                            setFieldValue("tin", selected.tin || "");
                            setFieldValue("vendor", selected.id || "");
                          }
                        }}
                      >
                        <option value="">Select a Project</option>
                        {projects?.map((project) => (
                          <option
                            key={project.id}
                            value={project.id.toString()}
                          >
                            {project.vendor}
                          </option>
                        ))}
                      </Field>
                    </div>
                  )}
                  {[
                    {
                      label: "Vendor",
                      name: "project",
                    },
                    {
                      label: "Address",
                      name: "address",
                    },
                    {
                      label: "Contact Number",
                      name: "contact_number",
                    },
                  ].map((item) => (
                    <div key={item.name} className="text-center">
                      <label className=" text-sm font-medium dark:text-white text-center uppercase">
                        {item.label}
                      </label>
                      <Field
                        type="text"
                        name={item.name}
                        className="bg-gray-50  dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                        disabled={!isEditMode} // Disable when not in edit mode
                      />
                    </div>
                  ))}
                  <div className="">
                    <label className="dark:text-white text-center">
                      Terms & Conditions
                    </label>
                    <Field
                      type="text"
                      name="terms"
                      className="bg-gray-50  dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                      placeholder="Enter terms and conditions for this quotation"
                    />
                  </div>
                </div>
              )}
              <input type="text" className="dark:text-white" name="vendor" />

              {isEditMode && (
                <div className="space-y-4">
                  {/* <h4 className="font-semibold">Project Details</h4> */}
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                    {[
                      {
                        label: "company",
                        name: "project",
                        type: "select",
                        placeholder: "enter terms_conditions",
                      },
                      {
                        label: "Address",
                        name: "address",
                        type: "text",
                        placeholder: "Address",
                      },
                      {
                        label: "TIN",
                        name: "tin",
                        type: "text",
                        placeholder: "TIN",
                      },
                      {
                        label: "Contact Number",
                        name: "contact_number",
                        type: "text",
                        placeholder: "Contact Number",
                      },
                      {
                        label: "Terms&Conditions",
                        name: "terms",
                        type: "text",
                        placeholder: "terms",
                      },
                      // {
                      //   label: "Vendor id",
                      //   name: "vendor",
                      //   type: "text",
                      //   placeholder: "Contact Number",
                      // },
                    ].map((item) => (
                      <div key={item.name}>
                        <label className="block mb-2 text-sm text-center uppercase font-medium dark:text-white">
                          {item.label}
                        </label>
                        {item.type === "select" ? (
                          <FastField
                            as="select"
                            name="project"
                            className="bg-gray-50  dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                            // onChange={(e) => {
                            //   setSelectedProject(e.target.value);
                            //   setFieldValue("project", e.target.value);
                            // }}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              const selectedId = e.target.value;
                              setSelectedProject(selectedId);
                              setFieldValue("project", selectedId);

                              const selectedVendor = projects?.find(
                                (proj) => proj.id.toString() === selectedId
                              );

                              if (selectedVendor) {
                                setFieldValue(
                                  "address",
                                  selectedVendor.address || ""
                                );
                                setFieldValue("tin", selectedVendor.tin || "");
                                setFieldValue(
                                  "contact_number",
                                  selectedVendor.contact_number || ""
                                );
                                setFieldValue(
                                  "vendor",
                                  selectedVendor.id || ""
                                );
                              }
                            }}
                          >
                            <option value="">Select a Project</option>
                            {projects?.map((project) => (
                              <option key={project.id} value={project.id}>
                                {project.vendor}
                              </option>
                            ))}
                          </FastField>
                        ) : (
                          <FastField
                            type={item.type}
                            name={item.name}
                            placeholder={item.placeholder}
                            className="bg-gray-50  dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                            required
                            disabled={!isEditMode} // Disable when not in edit mode
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Table for Adding Expenses */}
              <div className="space-y-1 mt-4">
                {/* <h4 className="font-semibold">Expenses</h4> */}
                <FieldArray
                  name="tableRows"
                  render={(arrayHelpers) => (
                    <>
                      <>
                        {isEditMode && (
                          <button
                            type="button"
                            onClick={() =>
                              arrayHelpers.push({
                                item: "",
                                // particulars: "",
                                description: "",
                                unit_price: 0,
                                quantity: 0,
                                total: 0,
                              })
                            }
                            className="btn bg-white  text-black uppercase mb-4"
                            disabled={!isEditMode} // Disable when not in edit mode
                          >
                            Add Row
                          </button>
                        )}
                      </>
                      <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
                        <table
                          style={{ width: "100%" }}
                          className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg"
                        >
                          <thead className="bg-white text-black  border-b-gray-400">
                            <tr className="text-sm font-medium text-center uppercase">
                              {[
                                "# ITEM",
                                "Description",
                                "Unit price",
                                "Quantity",
                                "Total",
                                // "action",
                                ...(isEditMode ? ["Action"] : []), // 👈 include conditionally
                              ].map((header) => (
                                <th key={header} className="p-2 text-center">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          {/* <tbody>
                            {values.tableRows.map((row, index) => (
                              <tr
                                key={index}
                                className={`transition-colors duration-300 ease-in-out ${
                                  index % 2 === 0
                                    ? "bg-gray-50 dark:bg-gray-800"
                                    : "bg-white dark:bg-gray-900"
                                } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
                              >
                                <td className="p-2 ">
                                  <Field
                                    type="text"
                                    name={`tableRows[${index}].item`}
                                    className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
                                    disabled={!isEditMode}
                                  />
                                </td>
                                <td className="p-2 ">
                                  <Field
                                    type="text"
                                    name={`tableRows[${index}].description`}
                                    className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
                                    disabled={!isEditMode}
                                  />
                                </td>
                                <td className="p-2 ">
                                  <Field
                                    type="number"
                                    name={`tableRows[${index}].unit_price`}
                                    className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
                                    disabled={!isEditMode}
                                    onChange={(
                                      e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                      const unit_price =
                                        parseFloat(e.target.value) || 0;
                                      const quantity =
                                        values.tableRows[index].quantity || 0;
                                      const total = unit_price * quantity;

                                      setFieldValue(
                                        `tableRows[${index}].unit_price`,
                                        unit_price
                                      );
                                      setFieldValue(
                                        `tableRows[${index}].total`,
                                        total
                                      );
                                    }}
                                  />
                                </td>
                                <td className="p-2 ">
                                  <Field
                                    type="number"
                                    name={`tableRows[${index}].quantity`}
                                    className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
                                    onChange={(
                                      e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                      const quantity =
                                        parseFloat(e.target.value) || 0;
                                      const unit_price =
                                        values.tableRows[index].unit_price || 0;
                                      const total = unit_price * quantity;

                                      setFieldValue(
                                        `tableRows[${index}].quantity`,
                                        quantity
                                      );
                                      setFieldValue(
                                        `tableRows[${index}].total`,
                                        total
                                      );
                                    }}
                                  />
                                </td>
                                <td className="p-2">
                                  <Field
                                    type="number"
                                    name={`tableRows[${index}].total`}
                                    readOnly
                                    className="text-center text-xs w-full border border-gray-200 p-1 rounded dark:border-white dark:text-white"
                                  />
                                </td>

                                {isEditMode && (
                                  <td className="p-2">
                                    <div className="flex justify-center">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          arrayHelpers.remove(index)
                                        }
                                        className="text-xs text-red-700 hover:cursor-pointer hover:underline uppercase dark:text-white"
                                      >
                                        Remove
                                      </button>
                                    </div>
                                  </td>
                                )}
                              </tr>
                            ))}
                          </tbody> */}
                          <tbody>
                            {values.tableRows.map((row, index) => (
                              <TableRow
                                key={index}
                                index={index}
                                row={row}
                                isEditMode={isEditMode}
                                setFieldValue={setFieldValue}
                                arrayHelpers={arrayHelpers}
                              />
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}
                />
              </div>
              <div className="flex justify-between py-2 border-t border-gray-300">
                <div className="ml-auto flex space-x-4 w-full uppercase">
                  <div className="flex flex-col w-1/4">
                    {" "}
                    <label className="font-semibold dark:text-white">
                      Discount
                    </label>
                    <Field
                      type="number"
                      name="discount"
                      className="bg-gray-50  dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const discount = parseFloat(e.target.value) || 0;
                        setFieldValue("discount", discount);
                      }}
                      disabled={!isEditMode}
                    />
                  </div>

                  <div className="flex flex-col w-1/4">
                    {" "}
                    <label className="font-semibold dark:text-white">
                      VAT (%)
                    </label>
                    <Field
                      type="number"
                      name="vat_percentage"
                      className="bg-gray-50  dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const vat_percentage = parseFloat(e.target.value);
                        setFieldValue("vat_percentage", vat_percentage);
                      }}
                      disabled={!isEditMode}
                    />
                  </div>

                  <div className="flex flex-col w-1/4">
                    {" "}
                    <label className="font-semibold dark:text-white">
                      Sub Total
                    </label>
                    <input
                      type="text"
                      name="sub_total"
                      value={PurchaseData?.sub_total}
                      readOnly
                      className="bg-gray-50  dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                      disabled={!isEditMode}
                    />
                  </div>

                  <div className="flex flex-col w-1/4">
                    {" "}
                    <label className="font-semibold dark:text-white">
                      VAT Value
                    </label>
                    <input
                      type="number"
                      value={(() => {
                        const vatPercentage =
                          (values.vat_percentage || 0) / 100;
                        return totalExpenses * vatPercentage;
                      })()}
                      // value={vatValue}
                      readOnly
                      className="bg-gray-50  dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                      disabled={!isEditMode}
                    />
                  </div>
                  <div className="flex flex-col w-1/4">
                    {" "}
                    <label className="font-semibold dark:text-white">
                      Grand Total
                    </label>
                    <input
                      type="number"
                      // value={(() => {
                      //   const discountAmount =
                      //     totalExpenses * (values.discount / 100) || 0;
                      //   const vatAmount =
                      //     totalExpenses * (values.vat / 100) || 0;
                      //   return totalExpenses - discountAmount + vatAmount;
                      // })()}
                      // value={PurchaseData?.grand_total}
                      value={(() => {
                        const totalExpenses = values.tableRows.reduce(
                          (acc, row) =>
                            acc + (row.unit_price * row.quantity || 0),
                          0
                        );
                        const discount = values.discount || 0;
                        const vatPercentage = values.vat_percentage || 0;

                        const vatAmount = totalExpenses * (vatPercentage / 100);
                        const grandTotal = totalExpenses + vatAmount - discount;

                        return grandTotal.toFixed(2); // Optional: round to 2 decimals
                      })()}
                      // value={grandTotal}
                      readOnly
                      className="bg-gray-50  dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm"
                      disabled={!isEditMode}
                    />
                  </div>
                </div>
              </div>

              {/* Grand Total */}

              {/* Submit and Cancel Buttons */}
              <div className="modal-action">
                {isEditMode ? (
                  <>
                    <button type="submit" className="btn uppercase">
                      update
                    </button>
                    {/* <button
                      type="button"
                      className="btn  text-black"
                      onClick={() => setShowRegisterModal(false)}
                    >
                      Cancel
                    </button> */}
                  </>
                ) : (
                  //   <button
                  //     type="button"
                  //     className="btn bg-white border border-black text-black"
                  //     onClick={() => setShowRegisterModal(false)}
                  //   >
                  //     Cancel
                  //   </button>
                  <Link
                    className="btn text-black uppercase"
                    href="/erp-v2/purchase-order"
                  >
                    back
                  </Link>
                )}
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default EditPurchase;
