// Fully optimized and lag-free version of test.tsx with useMemo and React.memo
"use client";
import React, {
  // ChangeEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Formik,
  Form,
  FieldArray,
  FastField,
  Field,
  FieldProps,
  FormikProps,
  // useFormikContext,
} from "formik";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchCashList } from "@/api/liquidations/fetchCash";
import { fetchCashDetailsById } from "@/api/liquidations/fetchProject";
import { fetchUserList } from "@/api/User/fetchUserList";
import { AddLiq, CreateLiq } from "@/api/liquidations/addLiq";
import Link from "next/link";
import LoadingSpinner from "@/components/Loading/LoadingSpinner";
import { TotalCashDisplay } from "../_components/Function/Total";

interface TableRow {
  date: string;
  particulars: string;
  expenses: number;
  cashFromAccounting: number;
  balance: number;
  vatIncluded: boolean;
  item: string;
}

interface SubItem {
  order: number;
  description: string;
}

interface TaskNote {
  order: number;
  description: string;
  items: SubItem[];
}

interface FormValues {
  project: string;
  project_name: string;
  date: string;
  date_requested: string | Date;
  remitted_by: string;
  received_by: string;
  liquidation_particulars: TableRow[];
  task_notes: TaskNote[];
}

const TableRowComponent = React.memo(
  ({
    index,
    remove,
    values,
  }: {
    index: number;
    remove: (index: number) => void;
    values: FormValues;
  }) => {
    const row = values.liquidation_particulars[index];
    const balance = useMemo(
      () => row.expenses - row.cashFromAccounting,
      [row.expenses, row.cashFromAccounting]
    );

    return (
      <tr
        className={`transition-colors duration-300 ease-in-out ${
          index % 2 === 0
            ? "bg-gray-50 dark:bg-gray-800"
            : "bg-white dark:bg-gray-900"
        } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
      >
        <td className="p-2 text-center">
          <FastField name={`liquidation_particulars[${index}].date`}>
            {({ field }: FieldProps) => (
              <input
                {...field}
                type="date"
                className="w-full border border-gray-200  text-center p-1 rounded"
              />
            )}
          </FastField>
        </td>
        <td className="p-2 text-center">
          <FastField name={`liquidation_particulars[${index}].item`}>
            {({ field }: FieldProps) => (
              <input
                {...field}
                className="w-full border border-gray-200  text-center p-1 rounded"
              />
            )}
          </FastField>
        </td>
        <td className="p-2 text-center">
          <FastField name={`liquidation_particulars[${index}].expenses`}>
            {({ field }: FieldProps) => (
              <input
                {...field}
                type="number"
                className="w-full border border-gray-200  text-center p-1 rounded"
              />
            )}
          </FastField>
        </td>
        <td className="p-2 text-center">
          <FastField
            name={`liquidation_particulars[${index}].cashFromAccounting`}
          >
            {({ field }: FieldProps) => (
              <input
                {...field}
                type="number"
                className="w-full border border-gray-200  text-center p-1 rounded"
              />
            )}
          </FastField>
        </td>
        <td className="p-2 text-center">{balance}</td>
        <td className="p-2 text-center">
          <FastField name={`liquidation_particulars[${index}].vatIncluded`}>
            {({ field }: FieldProps) => (
              <input
                {...field}
                type="checkbox"
                className="checkbox dark:text-white dark:border-white"
              />
            )}
          </FastField>
        </td>
        <td className="p-2 text-center">
          <button
            type="button"
            onClick={() => remove(index)}
            className="text-red-600 hover:underline uppercase"
          >
            Remove
          </button>
        </td>
      </tr>
    );
  }
);
TableRowComponent.displayName = "TableRowComponent";

const Test = () => {
  const [selectedProject, setSelectedProject] = useState("");
  const formikRef = useRef<FormikProps<FormValues>>(null);
  const queryClient = useQueryClient();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { mutate: registerLiquidation } = useMutation({
    mutationFn: (data: AddLiq) => CreateLiq(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["liquidations"] });
    },
    onError: (error) => console.error("Registration error:", error),
  });

  const { data: projects, isLoading: isLoadingProjects } = useQuery({
    queryKey: ["cash"],
    queryFn: fetchCashList,
  });

  const { data: users, isLoading: isUsersLoading } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUserList,
  });

  const { data: projectDetails } = useQuery({
    queryKey: ["projectDetails", selectedProject],
    queryFn: () => fetchCashDetailsById(Number(selectedProject)),
    enabled: !!selectedProject,
  });

  const projectOptions = useMemo(() => {
    return (
      projects?.map((p) => ({ value: String(p.id), label: p.serial_no })) || []
    );
  }, [projects]);

  const userOptions = useMemo(() => {
    return (
      users?.map((user) => ({
        value: String(user.id),
        label: user.full_name,
      })) || []
    );
  }, [users]);

  useEffect(() => {
    if (projectDetails && formikRef.current) {
      formikRef.current.setFieldValue(
        "project_name",
        projectDetails.special_instructions || ""
      );
      formikRef.current.setFieldValue(
        "date_requested",
        projectDetails.date_requested || ""
      );
      formikRef.current.setFieldValue(
        "liquidation_particulars",
        projectDetails.cash_requisition_items?.map((item) => ({
          date: projectDetails.date_requested || "",
          item: item.item || "",
          expenses: item.total_price || 0,
          cashFromAccounting: 0,
          balance: 0,
          vatIncluded: false,
          particulars: item.description || "",
        })) || []
      );
    }
  }, [projectDetails]);

  // const totalCash = useMemo(() => {
  //   const values = formikRef.current?.values;
  //   return (
  //     values?.liquidation_particulars?.reduce(
  //       (sum, row) => sum + Number(row.cashFromAccounting || 0),
  //       0
  //     ) || 0
  //   );
  // }, [formikRef.current?.values?.liquidation_particulars]);
  const initialValues: FormValues = {
    project: "",
    project_name: "",
    date: "",
    date_requested: "",
    remitted_by: "",
    received_by: "",
    liquidation_particulars: [
      {
        date: "",
        item: "",
        expenses: 0,
        cashFromAccounting: 0,
        vatIncluded: false,
        balance: 0,
        particulars: "",
      },
    ],
    task_notes: [
      {
        order: 0,
        description: "",
        items: [{ order: 0, description: "" }],
      },
    ],
  };
  const TaskNoteRow = React.memo(
    ({
      note,
      index,
      removeNote,
      pushSubItem,
      removeSubItem,
    }: {
      note: TaskNote;
      index: number;
      removeNote: () => void;
      pushSubItem: () => void;
      removeSubItem: (subIndex: number) => void;
    }) => (
      <div className="rounded p-3 ">
        {/* Main Note */}
        <div className="flex items-center gap-2 mb-2">
          <Field
            type="number"
            name={`task_notes[${index}].order`}
            className="dark:text-white w-16 h-8 text-sm border border-gray-300 rounded px-2"
            placeholder="#"
          />
          <Field
            type="text"
            name={`task_notes[${index}].description`}
            className="dark:text-white flex-1 h-8 text-sm border border-gray-300 rounded px-2"
            placeholder="Main description"
          />
          <button
            type="button"
            onClick={removeNote}
            className="text-xs text-red-600 hover:cursor-pointer"
            title="Remove note"
          >
            ✕
          </button>
        </div>

        {/* Sub Items */}
        <div className="space-y-2 pl-6">
          {(note.items || []).map((_, subIndex) => (
            <SubNoteRow
              key={subIndex}
              index={index}
              subIndex={subIndex}
              remove={() => removeSubItem(subIndex)}
            />
          ))}
          <button
            type="button"
            onClick={pushSubItem}
            className="dark:text-white hover:cursor-pointer text-xs text-blue-600 hover:underline mt-1"
          >
            + Add Subrow
          </button>
        </div>
      </div>
    )
  );
  TaskNoteRow.displayName = "TaskNoteRow";

  const SubNoteRow = React.memo(
    ({
      index,
      subIndex,
      remove,
    }: {
      index: number;
      subIndex: number;
      remove: () => void;
    }) => (
      <div className="flex items-center gap-2">
        <Field
          type="number"
          name={`task_notes[${index}].items[${subIndex}].order`}
          className="dark:text-white w-16 h-8 text-sm border border-gray-300 rounded px-2"
          placeholder="#"
        />
        <Field
          type="text"
          name={`task_notes[${index}].items[${subIndex}].description`}
          className="dark:text-white  flex-1 h-8 text-sm border border-gray-300 rounded px-2"
          placeholder="Sub description"
        />
        <button
          type="button"
          onClick={remove}
          className="text-xs text-red-600 hover:cursor-pointer"
          title="Remove sub-item"
        >
          ✕
        </button>
      </div>
    )
  );
  SubNoteRow.displayName = "SubNoteRow";

  interface SubItem {
    order: number;
    description: string;
  }

  interface TaskNote {
    order: number;
    description: string;
    items: SubItem[];
  }
  // interface Liq {
  //   // date: string;
  //   // particulars: string;
  //   // expenses: number;
  //   // cashFromAccounting: number;
  //   // balance: number;
  //   // vatIncluded: boolean;
  //   date: string;
  //   particulars: string;
  //   expenses: number;
  //   cashFromAccounting: number;
  //   balance: number;
  //   vatIncluded: boolean;
  // }
  const handleSubmit = async (
    values: FormValues,
    {
      resetForm,
      setSubmitting,
    }: { resetForm: () => void; setSubmitting: (isSubmitting: boolean) => void }
  ) => {
    try {
      setIsLoading(true);
      const mappedParticulars = values.liquidation_particulars.map((row) => ({
        date: row.date || "",
        particulars: row.item || row.particulars || "",
        expenses: row.expenses,
        cashFromAccounting: row.cashFromAccounting,
        balance: (row.expenses || 0) - (row.cashFromAccounting || 0),
        vatIncluded: row.vatIncluded,
      }));

      const liquidationData: AddLiq = {
        id: Number(values.project),
        liquidation_no: "LQ-" + Date.now(),
        photos: "",
        project_name: values.project_name,
        date: values.date,
        remitted_by: values.remitted_by,
        task_notes: values.task_notes.map((note) => ({
          description: note.description,
          items: note.items.map((item) => ({
            order: item.order,
            description: item.description,
          })),
        })),
        liquidation_particulars: mappedParticulars,
      };

      await registerLiquidation(liquidationData);
      setShowSuccess(true);
      resetForm();
    } catch (error) {
      console.error("Submission failed:", error);
    } finally {
      setSubmitting(false);
    }
  };
  // const totalCash = useMemo(() => {
  //   return values.liquidation_particulars.reduce(
  //     (sum, row) => sum + Number(row.cashFromAccounting || 0),
  //     0
  //   );
  // }, [values.liquidation_particulars]);
  if (isLoadingProjects || isUsersLoading) return <LoadingSpinner />;

  return (
    <div className="p-2">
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
      <Link className="btn mb-2 uppercase" href="/erp-v2/liquidation/">
        Back to liquidation list
      </Link>
      <Formik
        innerRef={formikRef}
        initialValues={initialValues}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue }) => {
          // const totalCash = useMemo(
          //   () =>
          //     values.liquidation_particulars.reduce(
          //       (sum, row) => sum + Number(row.cashFromAccounting || 0),
          //       0
          //     ),
          //   [values.liquidation_particulars]
          // );
          return (
            <Form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                  <label className="font-semibold dark:text-white">
                    Project
                  </label>
                  <FastField name="project">
                    {({ field }: FieldProps) => (
                      <select
                        {...field}
                        className="w-full border border-gray-200 text-center p-1 rounded dark:text-white dark:bg-gray-dark"
                        onChange={(e) => {
                          const id = e.target.value;
                          setSelectedProject(id);
                          setFieldValue("project", id);
                          setFieldValue("liquidation_particulars", []);
                          setFieldValue("project_name", "");
                        }}
                      >
                        <option value="">Select Project</option>
                        {projectOptions.map((p) => (
                          <option key={p.value} value={p.value}>
                            {p.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </FastField>
                </div>
                <div>
                  <label className="font-semibold dark:text-white">
                    Project Name
                  </label>
                  <FastField name="project_name">
                    {({ field }: FieldProps) => (
                      <input
                        {...field}
                        className="w-full border border-gray-200 text-center p-1 rounded dark:text-white dark:bg-gray-dark"
                        readOnly
                      />
                    )}
                  </FastField>
                </div>
                <div>
                  <label className="font-semibold dark:text-white">
                    Remitted By
                  </label>
                  <FastField name="remitted_by">
                    {({ field }: FieldProps) => (
                      <select
                        {...field}
                        className="w-full border border-gray-200 text-center p-1 rounded dark:text-white dark:bg-gray-dark"
                      >
                        <option value="">Select User</option>
                        {userOptions.map((u) => (
                          <option key={u.value} value={u.value}>
                            {u.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </FastField>
                </div>
                <div>
                  <label className="font-semibold dark:text-white">
                    Received By
                  </label>
                  <FastField name="received_by">
                    {({ field }: FieldProps) => (
                      <select
                        {...field}
                        className="w-full border border-gray-200 text-center p-1 rounded dark:text-white dark:bg-gray-dark"
                      >
                        <option value="">Select User</option>
                        {userOptions.map((u) => (
                          <option key={u.value} value={u.value}>
                            {u.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </FastField>
                </div>
                <div>
                  <label className="font-semibold dark:text-white">Date</label>
                  <FastField name="date">
                    {({ field }: FieldProps) => (
                      <input
                        {...field}
                        type="date"
                        className="w-full border border-gray-200 text-center p-1 rounded dark:text-white dark:bg-gray-dark"
                      />
                    )}
                  </FastField>
                </div>
              </div>

              {/* Table */}
              <FieldArray name="liquidation_particulars">
                {({ push, remove }) => (
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        push({
                          date: "",
                          item: "",
                          expenses: 0,
                          cashFromAccounting: 0,
                          vatIncluded: false,
                          balance: 0,
                          particulars: "",
                        })
                      }
                      className="btn mb-2 uppercase"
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
                            <th>Date</th>
                            <th>Item</th>
                            <th>Expenses</th>
                            <th>Cash</th>
                            <th>Balance</th>
                            <th>VAT</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {values.liquidation_particulars.map((_, index) => (
                            <TableRowComponent
                              key={index}
                              index={index}
                              remove={remove}
                              values={values}
                            />
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="text-right font-semibold mt-2 dark:text-white">
                      {/* Total Cash: {totalCash} */}
                      <TotalCashDisplay />
                    </div>
                  </div>
                )}
              </FieldArray>
              <FieldArray name="task_notes">
                {(noteHelpers) => (
                  <div className="space-y-3 mt-6">
                    {values.task_notes.map((note, index) => (
                      <TaskNoteRow
                        key={index}
                        note={note}
                        index={index}
                        removeNote={() => noteHelpers.remove(index)}
                        pushSubItem={() => {
                          const updatedNote = {
                            ...note,
                            items: [
                              ...note.items,
                              { order: 0, description: "" },
                            ],
                          };
                          noteHelpers.replace(index, updatedNote);
                        }}
                        removeSubItem={(subIndex: number) => {
                          const updatedNote = {
                            ...note,
                            items: note.items.filter((_, i) => i !== subIndex),
                          };
                          noteHelpers.replace(index, updatedNote);
                        }}
                      />
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        noteHelpers.push({
                          order: 0,
                          description: "",
                          items: [{ order: 0, description: "" }],
                        })
                      }
                      className="hover:cursor-pointer text-xs text-blue-600 hover:underline"
                    >
                      + Add Note
                    </button>
                  </div>
                )}
              </FieldArray>
              {/* Submit */}
              <div className="text-right">
                <button type="submit" className="btn uppercase">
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

export default Test;
