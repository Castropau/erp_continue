// import { updateRole, Updaterole } from "@/api/Roles/updateRole";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Formik, Form, Field } from "formik";
import React, { useState } from "react";
// import { Role } from "@/interfaces/Role"; // adjust path as needed
import { DepartmentL } from "@/api/depts/fetchDepartment";
import {
  updateDepartment,
  Updatedepartment,
} from "@/api/depts/updateDepartment";

interface EditDeptProps {
  id: number;
  initialData?: DepartmentL; // optional prefill if available
}

const EditDept: React.FC<EditDeptProps> = ({ id, initialData }) => {
  const [modal, setModal] = useState(false);
  const [departmentData, setdepartmentData] = useState<DepartmentL | null>(
    initialData || null
  );
  const queryClient = useQueryClient();

  const { mutate: updateDepartmentUp } = useMutation({
    mutationFn: (data: updateDepartment) => Updatedepartment(data.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["department"] });
      setModal(false);
    },
    onError: (error: Error) => {
      console.error("Error updating role:", error);
    },
  });

  const handleOpen = () => {
    if (initialData) {
      setdepartmentData(initialData);
      setModal(true);
    } else {
      // fallback or fetch role if needed
      const existingRole = queryClient
        .getQueryData<DepartmentL[]>(["department"])
        ?.find((r) => r.id === id);

      if (existingRole) {
        setdepartmentData(existingRole);
        setModal(true);
      } else {
        console.warn("department not found in cache.");
      }
    }
  };
  // const [isLoading, setIsLoading] = useState(false);
  // const [showSuccess, setShowSuccess] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false); // controls alert visibility
  const [isLoading, setIsLoading] = useState(false); // controls spinner vs checkmark
  // const [showSuccessMessage, setShowSuccessMessage] = useState(false); // controls success text visibility
  return (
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
      <button
        onClick={handleOpen}
        className="flex items-center gap-2 px-3 py-1 hover:cursor-pointer text-blue-600 hover:underline text-xs uppercase dark:text-white"
      >
        edit
      </button>

      {modal && departmentData && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-center px-4">
          <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-6 rounded-lg shadow-xl w-full max-w-md relative">
            <h3 className="text-xl font-semibold mb-4 text-center">
              Edit department
            </h3>

            <Formik
              initialValues={{ department: departmentData.department || "" }}
              enableReinitialize
              // onSubmit={(values) => {
              //   updateDepartmentUp({
              //     id: departmentData.id,
              //     department: values.department,
              //   });
              // }}
              // onSubmit={async (values, { setSubmitting }) => {
              //   try {
              //     setIsLoading(true);

              //     await updateDepartmentUp({
              //       id: departmentData.id,
              //       department: values.department,
              //     });

              //     console.log(values);

              //     setShowSuccess(true); // Show the success alert
              //     // setIsLoading(false);

              //     // setTimeout(() => {
              //     //   setIsLoading(false);
              //     //   window.location.href = "/erp-v2/user/department/"; // 🔁 Redirect to dashboard
              //     // }, 2000);
              //     setTimeout(() => {
              //       setIsLoading(false);

              //       // setShowSuccess(false);
              //       setModal(false); // close modal
              //       // window.location.href = "/erp-v2/labor_of_computation/"; // optional redirect
              //     }, 2000);
              //   } catch (error) {
              //     console.error("Submission failed:", error);
              //   } finally {
              //     setSubmitting(false);
              //   }
              // }}
              // onSubmit={async (values, { setSubmitting }) => {
              //   try {
              //     setIsLoading(true);
              //     setShowSuccess(true); // 👈 Show alert (with spinner initially)

              //     await updateDepartmentUp({
              //       id: departmentData.id,
              //       department: values.department,
              //     });

              //     console.log(values);

              //     // setIsLoading(false); // 👈 Switch from spinner to check icon

              //     setTimeout(() => {
              //       setIsLoading(false);
              //       // setShowSuccess(false); // ✅ Hides "Updated successfully!" after 2s
              //       setModal(false); // ✅ Closes the modal
              //     }, 2000);
              //   } catch (error) {
              //     console.error("Submission failed:", error);
              //   } finally {
              //     setSubmitting(false);
              //   }
              // }}
              // onSubmit={async (values, { setSubmitting }) => {
              //   try {
              //     setIsLoading(true);
              //     setShowSuccess(true); // Show alert with spinner

              //     await updateDepartmentUp({
              //       id: departmentData.id,
              //       department: values.department,
              //     });

              //     console.log(values);

              //     setTimeout(() => {
              //       setIsLoading(false); // Switch spinner to check icon
              //       // setShowSuccess(false); // Hide alert after 2 seconds
              //       setModal(false); // Close modal
              //     }, 2000);
              //   } catch (error) {
              //     console.error("Submission failed:", error);
              //   } finally {
              //     setSubmitting(false);
              //   }
              // }}
              onSubmit={async (values, { setSubmitting }) => {
                try {
                  setShowSuccess(true);
                  setIsLoading(true); // Show spinner + "Updating..."

                  await updateDepartmentUp({
                    id: departmentData.id,
                    department: values.department,
                  });
                  setModal(false); // Close modal
                  // After update finished, keep spinner + Updating... for 1 second
                  setTimeout(() => {
                    setIsLoading(false); // Switch spinner off → check icon
                    // Hide "Updating..." by switching isLoading to false

                    // After 1 second, hide the alert completely
                    setTimeout(() => {
                      setShowSuccess(false); // Hide alert
                      // setModal(false); // Close modal
                    }, 1000);
                  }, 1000);
                } catch (error) {
                  console.error("Submission failed:", error);
                } finally {
                  setSubmitting(false);
                }
              }}

              // onSubmit={async (values, { setSubmitting }) => {
              //   try {
              //     // 🔄 Start loading
              //     setIsLoading(true);
              //     // setShowSuccess(false); // Hide success while loading

              //     // ✅ Await the mutation
              //     await updateDepartmentUp({
              //       id: departmentData.id,
              //       department: values.department,
              //     });

              //     console.log(values);

              //     // ✅ Stop loading and show success
              //     setIsLoading(false);
              //     setShowSuccess(true);

              //     // Optional: auto-close modal or redirect
              //     setTimeout(() => {
              //       setShowSuccess(false);
              //       setModal(false); // close modal
              //       // window.location.href = "/erp-v2/labor_of_computation/"; // optional redirect
              //     }, 2000);
              //   } catch (error) {
              //     console.error("Submission failed:", error);
              //   } finally {
              //     setSubmitting(false);
              //     setIsLoading(false);
              //   }
              // }}
            >
              <Form>
                <div className="mb-4">
                  <label
                    htmlFor="department"
                    className="block text-sm font-medium mb-1"
                  >
                    Department Name
                  </label>
                  <Field
                    type="text"
                    id="department"
                    name="department"
                    className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="Enter department name"
                  />
                </div>

                <div className="flex justify-end mt-2">
                  <button
                    type="button"
                    className="btn uppercase mr-2 bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded"
                    onClick={() => setModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn uppercase bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                  >
                    save
                  </button>
                </div>
              </Form>
            </Formik>
          </div>
        </div>
      )}
    </>
  );
};

export default EditDept;
