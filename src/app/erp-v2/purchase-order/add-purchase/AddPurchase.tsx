"use client";
import React, { useState, useEffect } from "react";
import {
  Formik,
  Form,
  FastField,
  FieldArray,
  FormikHelpers,
  FieldInputProps,
  useFormikContext,
} from "formik";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { fetchVendorsList } from "@/api/vendor/fetchVendor";
import { CreatePurchase } from "@/api/purchase-order/createPurchase";
import LoadingSpinner from "@/components/Loading/LoadingSpinner";

interface Vendor {
  id: number;
  vendor: string;
  address?: string;
  contact_number?: string;
  tin?: string;
}

interface TableRow {
  item: string;
  description: string;
  srp: number;
  quantity: number;
  total: number;
  unit_price?: number;
}

interface FormValues {
  project: string;
  address?: string;
  tin?: string;
  contact_number?: string;
  terms: string;
  discount: number;
  discount_input: string;
  vat: number;
  sub_total: number;
  grand_total: number;
  tableRows: TableRow[];
  vat_percentage: number;
}

const inputClass =
  "bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm";

// ✅ Auto-calculation component using Formik context
const PurchaseAutoCalculator = () => {
  const { values, setFieldValue } = useFormikContext<FormValues>();

  // useEffect(() => {
  //   let subtotal = 0;

  //   values.tableRows.forEach((row, i) => {
  //     const total = (row.srp || 0) * (row.quantity || 0);
  //     subtotal += total;
  //     if (row.total !== total) {
  //       setFieldValue(`tableRows[${i}].total`, total, false);
  //     }
  //   });

  //   const vatValue = (subtotal * (values.vat || 0)) / 100;
  //   const grandTotal = subtotal + vatValue - (values.discount || 0);

  //   setFieldValue("sub_total", subtotal, false);
  //   setFieldValue("vat", vatValue, false);
  //   setFieldValue("grand_total", grandTotal, false);
  // }, [values.tableRows, values.vat, values.discount, setFieldValue]);

  // return null;
  // useEffect(() => {
  //   let subtotal = 0;

  //   values.tableRows.forEach((row, i) => {
  //     const total = (row.srp || 0) * (row.quantity || 0);
  //     subtotal += total;

  //     if (row.total !== total) {
  //       setFieldValue(`tableRows[${i}].total`, total, false);
  //     }
  //   });

  //   const vatValue = (subtotal * (values.vat_percentage || 0)) / 100;
  //   const grandTotal = subtotal + vatValue - (values.discount || 0);

  //   setFieldValue("sub_total", subtotal, false);
  //   setFieldValue("vat", vatValue, false);
  //   setFieldValue("grand_total", grandTotal, false);
  // }, [values.tableRows, values.vat_percentage, values.discount, setFieldValue]);
  // useEffect(() => {
  //   let subtotal = 0;

  //   values.tableRows.forEach((row, i) => {
  //     const total = (row.srp || 0) * (row.quantity || 0);
  //     subtotal += total;

  //     if (row.total !== total) {
  //       setFieldValue(`tableRows[${i}].total`, total, false);
  //     }
  //   });

  //   const vatValue = (subtotal * (values.vat_percentage || 0)) / 100;
  //   const grandTotal = subtotal + vatValue - (values.discount || 0);

  //   setFieldValue("sub_total", subtotal, false);
  //   setFieldValue("vat", vatValue, false); // calculated
  //   setFieldValue("grand_total", grandTotal, false);
  // }, [values.tableRows, values.vat_percentage, values.discount, setFieldValue]);
  useEffect(() => {
    let subtotal = 0;

    values.tableRows.forEach((row, i) => {
      const total = (row.srp || 0) * (row.quantity || 0);
      subtotal += total;

      if (row.total !== total) {
        setFieldValue(`tableRows[${i}].total`, total, false);
      }
    });

    const vatPercentage = values.vat_percentage || 0;
    const vatAmount = (subtotal * vatPercentage) / 100;
    const grandTotal = subtotal + vatAmount - (values.discount || 0);

    setFieldValue("sub_total", subtotal, false);
    setFieldValue("vat", vatAmount, false); // ✅ computed
    setFieldValue("grand_total", grandTotal, false);
  }, [values.tableRows, values.vat_percentage, values.discount, setFieldValue]);

  return null; // ✅ THIS IS CRUCIAL
};

const AddPurchase: React.FC = () => {
  const queryClient = useQueryClient();
  const [selectedProject, setSelectedProject] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { data: projects, isLoading: projectL } = useQuery<Vendor[]>({
    queryKey: ["projects"],
    queryFn: fetchVendorsList,
  });

  const { mutateAsync: registerQuotation } = useMutation({
    mutationFn: (data: CreatePurchase) => CreatePurchase(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["purchase"] });
    },
  });
  console.log(selectedProject);
  if (projectL) return <LoadingSpinner />;

  return (
    <div>
      {showSuccess && (
        <div className="alert alert-success fixed top-5 right-5 z-50">
          {isLoading ? "Submitting..." : "Submitted successfully!"}
        </div>
      )}

      <Link className="btn mb-2 uppercase" href="/erp-v2/purchase-order">
        Back to purchase order list
      </Link>

      <Formik<FormValues>
        initialValues={{
          project: "",
          address: "",
          tin: "",
          contact_number: "",
          terms: "",
          discount: 0,
          discount_input: "0",
          vat_percentage: 0,
          vat: 0,
          sub_total: 0,
          grand_total: 0,
          tableRows: [
            { item: "", description: "", srp: 0, quantity: 0, total: 0 },
          ],
        }}
        validateOnChange={false}
        validateOnBlur={true}
        onSubmit={async (
          values,
          { resetForm, setSubmitting }: FormikHelpers<FormValues>
        ) => {
          const payload: CreatePurchase = {
            items: values.tableRows.map((row) => ({
              item: row.item,
              description: row.description || "",
              unit_price: row.srp,
              quantity: row.quantity,
            })),
            terms: values.terms,
            discount: values.discount,
            vat_percentage: values.vat,
            vendor: parseFloat(values.project),
          };

          try {
            setIsLoading(true);
            await registerQuotation(payload);
            setShowSuccess(true);
            resetForm();
            setTimeout(() => {
              setIsLoading(false);
              window.location.href = "/erp-v2/purchase-order";
            }, 2000);
          } catch (error) {
            console.error("Failed to submit purchase:", error);
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ values, setFieldValue }) => (
          <Form className="space-y-4">
            <PurchaseAutoCalculator />

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 uppercase">
              <div>
                <label>Company</label>
                <FastField
                  as="select"
                  name="project"
                  className={inputClass}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                    const id = e.target.value;
                    setSelectedProject(id);
                    setFieldValue("project", id);
                    const selected = projects?.find(
                      (p) => p.id.toString() === id
                    );
                    if (selected) {
                      setFieldValue("address", selected.address ?? "");
                      setFieldValue("tin", selected.tin ?? "");
                      setFieldValue(
                        "contact_number",
                        selected.contact_number ?? ""
                      );
                    }
                  }}
                >
                  <option value="">Select a project</option>
                  {projects?.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.vendor}
                    </option>
                  ))}
                </FastField>
              </div>
              <div>
                <label>Address</label>
                <FastField
                  name="address"
                  type="text"
                  className={inputClass}
                  disabled
                />
              </div>
              <div>
                <label>TIN</label>
                <FastField
                  name="tin"
                  type="text"
                  className={inputClass}
                  disabled
                />
              </div>
              <div>
                <label>Contact</label>
                <FastField
                  name="contact_number"
                  type="text"
                  className={inputClass}
                  disabled
                />
              </div>
              <div>
                <label>Terms & Conditions</label>
                <FastField name="terms" type="text" className={inputClass} />
              </div>
            </div>

            <FieldArray name="tableRows">
              {({ remove, push }) => (
                <div>
                  <button
                    type="button"
                    className="btn mb-2 uppercase"
                    onClick={() =>
                      push({
                        item: "",
                        description: "",
                        srp: 0,
                        quantity: 0,
                        total: 0,
                      })
                    }
                  >
                    Add Row
                  </button>
                  <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
                    <table
                      style={{ width: "100%" }}
                      className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg"
                    >
                      <thead className="bg-white text-black  border-b-gray-400">
                        <tr className="text-sm font-medium text-center uppercase">
                          <th>Item</th>
                          <th>Description</th>
                          <th>SRP</th>
                          <th>Qty</th>
                          <th>Total</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {values.tableRows.map((row, i) => (
                          <tr
                            key={i}
                            className={`transition-colors duration-300 ease-in-out ${
                              i % 2 === 0
                                ? "bg-gray-50 dark:bg-gray-800"
                                : "bg-white dark:bg-gray-900"
                            } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
                          >
                            <td>
                              <FastField
                                name={`tableRows[${i}].item`}
                                className={inputClass}
                              />
                            </td>
                            <td>
                              <FastField
                                name={`tableRows[${i}].description`}
                                className={inputClass}
                              />
                            </td>
                            <td>
                              <FastField name={`tableRows[${i}].srp`}>
                                {({
                                  field,
                                }: {
                                  field: FieldInputProps<number>;
                                }) => (
                                  <input
                                    {...field}
                                    type="number"
                                    className={inputClass}
                                    onChange={(e) =>
                                      setFieldValue(
                                        `tableRows[${i}].srp`,
                                        parseFloat(e.target.value) || 0
                                      )
                                    }
                                  />
                                )}
                              </FastField>
                            </td>
                            <td>
                              <FastField name={`tableRows[${i}].quantity`}>
                                {({
                                  field,
                                }: {
                                  field: FieldInputProps<number>;
                                }) => (
                                  <input
                                    {...field}
                                    type="number"
                                    className={inputClass}
                                    onChange={(e) =>
                                      setFieldValue(
                                        `tableRows[${i}].quantity`,
                                        parseFloat(e.target.value) || 0
                                      )
                                    }
                                  />
                                )}
                              </FastField>
                            </td>
                            <td>
                              <FastField
                                name={`tableRows[${i}].total`}
                                type="number"
                                readOnly
                                className={inputClass}
                              />
                            </td>
                            <td className="text-center">
                              <button
                                type="button"
                                onClick={() => remove(i)}
                                className="text-red-500 text-xs uppercase"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </FieldArray>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 uppercase">
              <div>
                <label className="font-semibold">Discount</label>
                <FastField
                  name="discount_input"
                  type="text"
                  className={inputClass}
                  // onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                  //   const input = e.target.value.trim();
                  //   setFieldValue("discount_input", input);
                  //   const subtotal = values.sub_total || 0;
                  //   if (input.endsWith("%")) {
                  //     const percent = parseFloat(input.replace("%", "")) || 0;
                  //     setFieldValue("discount", subtotal * (percent / 100));
                  //   } else {
                  //     setFieldValue("discount", parseFloat(input) || 0);
                  //   }
                  // }}
                  onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                    const input = e.target.value.trim();
                    setFieldValue("discount_input", input);
                    const subtotal = values.sub_total || 0;
                    if (input.endsWith("%")) {
                      const percent = parseFloat(input.replace("%", "")) || 0;
                      setFieldValue("discount", subtotal * (percent / 100));
                    } else {
                      setFieldValue("discount", parseFloat(input) || 0);
                    }
                  }}
                />
              </div>
              <div>
                <label className="font-semibold">VAT (%)</label>
                <FastField
                  name="vat_percentage"
                  type="number"
                  className={inputClass}
                  onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                    const val = parseFloat(e.target.value) || 0;
                    setFieldValue("vat_percentage", val); // ✅ this is the percentage input
                  }}
                />
              </div>

              <div>
                <label className="font-semibold">Subtotal</label>
                <input
                  type="number"
                  value={values.sub_total}
                  readOnly
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold">VAT Value</label>
                <input
                  type="number"
                  value={values.vat}
                  readOnly
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold">Grand Total</label>
                <input
                  type="number"
                  value={values.grand_total}
                  readOnly
                  className={inputClass}
                />
              </div>
            </div>

            <div className="modal-action">
              <button type="submit" className="btn uppercase">
                Submit
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AddPurchase;
