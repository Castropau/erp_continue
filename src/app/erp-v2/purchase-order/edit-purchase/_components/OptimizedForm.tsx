// "use client";
// import React, { useMemo, useCallback, memo, useState } from "react";
// import { Formik, Form, Field, FieldArray, FastField } from "formik";

// // Memoized Table Row Component

// const TableRow = memo(({ index, isEditMode, arrayHelpers }) => {
//   return (
//     <tr className="text-center text-xs">
//       <td>
//         <Field
//           type="text"
//           name={`tableRows[${index}].item`}
//           className="input-class"
//           disabled={!isEditMode}
//         />
//       </td>
//       <td>
//         <Field
//           type="text"
//           name={`tableRows[${index}].description`}
//           className="input-class"
//           disabled={!isEditMode}
//         />
//       </td>
//       <td>
//         <Field name={`tableRows[${index}].unit_price`}>
//           {({ field, form }) => (
//             <input
//               {...field}
//               type="number"
//               className="input-class"
//               disabled={!isEditMode}
//               onChange={(e) => {
//                 const price = parseFloat(e.target.value) || 0;
//                 const quantity = form.values.tableRows[index].quantity || 0;
//                 form.setFieldValue(`tableRows[${index}].unit_price`, price);
//                 form.setFieldValue(
//                   `tableRows[${index}].total`,
//                   price * quantity
//                 );
//               }}
//             />
//           )}
//         </Field>
//       </td>
//       <td>
//         <Field name={`tableRows[${index}].quantity`}>
//           {({ field, form }) => (
//             <input
//               {...field}
//               type="number"
//               className="input-class"
//               disabled={!isEditMode}
//               onChange={(e) => {
//                 const quantity = parseFloat(e.target.value) || 0;
//                 const price = form.values.tableRows[index].unit_price || 0;
//                 form.setFieldValue(`tableRows[${index}].quantity`, quantity);
//                 form.setFieldValue(
//                   `tableRows[${index}].total`,
//                   price * quantity
//                 );
//               }}
//             />
//           )}
//         </Field>
//       </td>
//       <td>
//         <Field
//           type="number"
//           name={`tableRows[${index}].total`}
//           readOnly
//           className="input-class"
//         />
//       </td>
//       {isEditMode && (
//         <td>
//           <button
//             type="button"
//             onClick={() => arrayHelpers.remove(index)}
//             className="text-red-600 text-xs"
//           >
//             Remove
//           </button>
//         </td>
//       )}
//     </tr>
//   );
// });

// const OptimizedForm = ({
//   PurchaseData,
//   isEditMode,
//   projects,
//   //   setIsLoading,
//   //   updateView,
//   id,
//   setShowSuccess,
// }) => {
//   const [selectedVendor, setSelectedVendor] = useState(null);
//   const [selectedProject, setSelectedProject] = useState("");

//   return (
//     <Formik
//       initialValues={{
//         project: PurchaseData?.to_vendor?.vendor || "",
//         address: PurchaseData?.to_vendor?.address || "",
//         contact_number: PurchaseData?.to_vendor?.contact_number || "",
//         tin: PurchaseData?.to_vendor?.tin || "",
//         vendor: PurchaseData?.to_vendor.id || "",
//         terms: PurchaseData?.terms || "",
//         discount: PurchaseData?.discount || 0,
//         vat_percentage: PurchaseData?.vat_percentage || 0,
//         sub_total: PurchaseData?.sub_total || "",
//         tableRows: PurchaseData?.items || [
//           { item: "", description: "", unit_price: 0, quantity: 0, total: 0 },
//         ],
//         notesRows: [{ note: "" }],
//       }}
//       enableReinitialize
//       onSubmit={async (values, { setSubmitting }) => {
//         const updatedData = {
//           vendor: Number(values.vendor),
//           to_vendor: values.project,
//           terms: values.terms,
//           discount: values.discount,
//           vat_percentage: values.vat_percentage,
//           items: values.tableRows.map((item) => ({
//             ...item,
//             unit_price: Number(item.unit_price),
//             quantity: item.quantity,
//           })),
//         };

//         try {
//           setIsLoading(true);
//           await updateView(id, updatedData);
//           setShowSuccess(true);
//         } catch (err) {
//           console.error("Update failed:", err);
//         } finally {
//           setSubmitting(false);
//         }
//       }}
//     >
//       {({ values, setFieldValue }) => {
//         // Memoized Calculations
//         const totalExpenses = useMemo(() => {
//           return values.tableRows.reduce(
//             (acc, row) => acc + (row.unit_price * row.quantity || 0),
//             0
//           );
//         }, [values.tableRows]);

//         const vatValue = useMemo(() => {
//           const vat = values.vat_percentage / 100 || 0;
//           return totalExpenses * vat;
//         }, [totalExpenses, values.vat_percentage]);

//         const grandTotal = useMemo(() => {
//           return totalExpenses + vatValue - (values.discount || 0);
//         }, [totalExpenses, vatValue, values.discount]);

//         // Memoized Handlers
//         const handleUnitPriceChange = useCallback(
//           (index, e) => {
//             const price = parseFloat(e.target.value) || 0;
//             const quantity = values.tableRows[index].quantity || 0;
//             setFieldValue(`tableRows[${index}].unit_price`, price);
//             setFieldValue(`tableRows[${index}].total`, price * quantity);
//           },
//           [values.tableRows, setFieldValue]
//         );

//         const handleQuantityChange = useCallback(
//           (index, e) => {
//             const quantity = parseFloat(e.target.value) || 0;
//             const price = values.tableRows[index].unit_price || 0;
//             setFieldValue(`tableRows[${index}].quantity`, quantity);
//             setFieldValue(`tableRows[${index}].total`, price * quantity);
//           },
//           [values.tableRows, setFieldValue]
//         );

//         const handleVendorChange = useCallback(
//           (e) => {
//             const vendorId = e.target.value;
//             setSelectedProject(vendorId);
//             setFieldValue("project", vendorId);
//             setFieldValue("vendor", vendorId);

//             const selected = projects.find((v) => v.id.toString() === vendorId);
//             setSelectedVendor(selected || null);

//             if (selected) {
//               setFieldValue("address", selected.address || "");
//               setFieldValue("contact_number", selected.contact_number || "");
//               setFieldValue("tin", selected.tin || "");
//               setFieldValue("vendor", selected.id);
//             }
//           },
//           [projects, setFieldValue]
//         );

//         return (
//           <Form>
//             {/* Vendor Selector */}
//             <Field
//               as="select"
//               name="project"
//               className="input-class"
//               onChange={handleVendorChange}
//               disabled={!isEditMode}
//             >
//               <option value="">Select a Project</option>
//               {projects.map((proj) => (
//                 <option key={proj.id} value={proj.id}>
//                   {proj.vendor}
//                 </option>
//               ))}
//             </Field>

//             {/* Contact Info */}
//             <div className="grid grid-cols-2 gap-4">
//               <FastField name="address" className="input-class" />
//               <FastField name="contact_number" className="input-class" />
//               <FastField name="tin" className="input-class" />
//               <FastField name="terms" className="input-class" />
//             </div>

//             {/* Table Rows */}
//             <FieldArray name="tableRows">
//               {(arrayHelpers) => (
//                 <div>
//                   <button
//                     type="button"
//                     onClick={() =>
//                       arrayHelpers.push({
//                         item: "",
//                         description: "",
//                         unit_price: 0,
//                         quantity: 0,
//                         total: 0,
//                       })
//                     }
//                     className="btn"
//                   >
//                     Add Row
//                   </button>

//                   <table className="table">
//                     <thead>
//                       <tr>
//                         <th>Item</th>
//                         <th>Description</th>
//                         <th>Unit Price</th>
//                         <th>Qty</th>
//                         <th>Total</th>
//                         {isEditMode && <th>Action</th>}
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {values.tableRows.map((row, index) => (
//                         <TableRow
//                           key={index}
//                           index={index}
//                           row={row}
//                           isEditMode={isEditMode}
//                           handleUnitPriceChange={handleUnitPriceChange}
//                           handleQuantityChange={handleQuantityChange}
//                           arrayHelpers={arrayHelpers}
//                         />
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )}
//             </FieldArray>

//             {/* Totals */}
//             <div className="grid grid-cols-3 gap-2 mt-4">
//               <label>Sub Total</label>
//               <input
//                 readOnly
//                 value={totalExpenses.toFixed(2)}
//                 className="input-class"
//               />
//               <label>VAT Value</label>
//               <input
//                 readOnly
//                 value={vatValue.toFixed(2)}
//                 className="input-class"
//               />
//               <label>Grand Total</label>
//               <input
//                 readOnly
//                 value={grandTotal.toFixed(2)}
//                 className="input-class"
//               />
//             </div>

//             {/* Submit */}
//             <button type="submit" className="btn mt-4">
//               Submit
//             </button>
//           </Form>
//         );
//       }}
//     </Formik>
//   );
// };

// export default OptimizedForm;
