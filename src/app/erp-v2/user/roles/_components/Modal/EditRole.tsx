import { updateRole, Updaterole } from "@/api/Roles/updateRole";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Formik, Form, Field } from "formik";
import React, { useState } from "react";
import { Role } from "@/interfaces/Role"; // adjust path as needed

interface EditRoleProps {
  id: number;
  initialData?: Role; // optional prefill if available
}

const EditRole: React.FC<EditRoleProps> = ({ id, initialData }) => {
  const [modal, setModal] = useState(false);
  const [roleData, setRoleData] = useState<Role | null>(initialData || null);
  const queryClient = useQueryClient();

  const { mutate: updateRoleMutate } = useMutation({
    mutationFn: (data: updateRole) => Updaterole(data.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["role"] });
      setModal(false);
    },
    onError: (error: Error) => {
      console.error("Error updating role:", error);
    },
  });

  const handleOpen = () => {
    if (initialData) {
      setRoleData(initialData);
      setModal(true);
    } else {
      // fallback or fetch role if needed
      const existingRole = queryClient
        .getQueryData<Role[]>(["role"])
        ?.find((r) => r.id === id);

      if (existingRole) {
        setRoleData(existingRole);
        setModal(true);
      } else {
        console.warn("Role not found in cache.");
      }
    }
  };
  const [showSuccess, setShowSuccess] = useState(false); // controls alert visibility
  const [isLoading, setIsLoading] = useState(false);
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
        className="hover:cursor-pointer flex items-center gap-2 px-3 py-1 text-blue-600 hover:underline text-xs uppercase dark:text-white"
      >
        edit
      </button>

      {modal && roleData && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-center px-4">
          <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-6 rounded-lg shadow-xl w-full max-w-md relative">
            <h3 className="text-xl font-semibold mb-4 text-center">
              Edit Role
            </h3>

            <Formik
              initialValues={{ role: roleData.role || "" }}
              enableReinitialize
              // onSubmit={(values) => {
              //   updateRoleMutate({ id: roleData.id, role: values.role });
              // }}
              onSubmit={async (values, { setSubmitting }) => {
                try {
                  setShowSuccess(true);
                  setIsLoading(true); // Show spinner + "Updating..."

                  await updateRoleMutate({
                    id: roleData.id,
                    role: values.role,
                  });

                  // After update finished, keep spinner + Updating... for 1 second
                  setTimeout(() => {
                    setIsLoading(false); // Switch spinner off → check icon
                    // Hide "Updating..." by switching isLoading to false

                    // After 1 second, hide the alert completely
                    setTimeout(() => {
                      setShowSuccess(false); // Hide alert
                      setModal(false); // Close modal
                    }, 1000);
                  }, 1000);
                } catch (error) {
                  console.error("Submission failed:", error);
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              <Form>
                <div className="mb-4">
                  <label
                    htmlFor="role"
                    className="block text-sm font-medium mb-1"
                  >
                    Role Name
                  </label>
                  <Field
                    type="text"
                    id="role"
                    name="role"
                    className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="Enter role name"
                  />
                </div>

                <div className="flex justify-end mt-2">
                  <button
                    type="button"
                    className="btn uppercase hover:cursor-pointer bg-gray-300 mr-2 hover:bg-gray-400 text-black px-4 py-2 rounded"
                    onClick={() => setModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn uppercase hover:cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                  >
                    Save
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

export default EditRole;
