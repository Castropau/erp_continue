"use client";
import { AddDepartments, CreateDepartment } from "@/api/depts/createDepartment";
// import { AddDepartment, CreateDepartment } from "@/api/depts/createDepartment";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Field, Form, Formik } from "formik";
import React, { useState } from "react";

const AddDept = () => {
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const queryClient = useQueryClient();
  // const [modal, setModal] = useState(false);

  const {
    mutate: register,
    isError,
    error,
  } = useMutation({
    mutationFn: (data: AddDepartments) => CreateDepartment(data),
    onSuccess: () => {
      console.log("registered");
      queryClient.invalidateQueries({ queryKey: ["department"] });
      setShowRegisterModal(false);
    },
    onError: (error) => {
      console.error("Registration error:", error);
    },
  });
  // const handleSubmit = (values: any) => {
  //   console.log("Form data to submit:", values);
  //   register(values);
  // };
  const [showSuccess, setShowSuccess] = useState(false); // controls alert visibility
  const [isLoading, setIsLoading] = useState(false); // controls spinner vs checkmark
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
          <span>{isLoading ? "Submitting..." : "Submitted successfully!"}</span>
        </div>
      )}
      <div className="flex justify-end">
        <button
          className="btn bg-blue-500 text-white uppercase"
          onClick={() => setShowRegisterModal(true)}
        >
          {/* <FaCirclePlus className="w-6 h-5 btn-info" /> */}
          Add department
        </button>
      </div>
      {showRegisterModal && (
        <dialog open className="modal">
          <div className="modal-box w-11/12 max-w-md rounded-lg shadow-lg bg-white p-6 dark:bg-gray-800">
            <h3 className="text-xl font-semibold text-center mb-4 dark:text-white">
              Department
            </h3>

            <Formik
              initialValues={{
                department: "",
              }}
              onSubmit={async (values, { resetForm, setSubmitting }) => {
                // register(values);
                // resetForm();
                // console.log(values);
                try {
                  setIsLoading(true);
                  await register(values);
                  resetForm();
                  console.log(values);
                  setShowRegisterModal(false); // Close modal
                  setShowSuccess(true);

                  setTimeout(() => {
                    setIsLoading(false); // Switch spinner off → check icon
                    // Hide "Updating..." by switching isLoading to false

                    // After 1 second, hide the alert completely
                    setTimeout(() => {
                      setShowSuccess(false); // Hide alert
                      // setShowRegisterModal(false); // Close modal
                    }, 1000);
                  }, 1000);
                } catch (error) {
                  console.error("Submission failed:", error);
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              <Form className="space-y-6 md:space-y-8">
                {isError && (
                  <div className="text-red-500 mt-4 text-sm">
                    <p>Error: {error?.message || "An error occurred"}</p>
                  </div>
                )}
                {[
                  {
                    type: "text",
                    name: "department",
                    placeholder: "Enter department",
                    label: "Department",
                  },
                ].map((item) => (
                  <div key={item.name} className="space-y-4">
                    <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                      {item.label}
                    </label>
                    <Field
                      type={item.type}
                      id={item.name}
                      name={item.name}
                      className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      placeholder={item.placeholder}
                      required
                    />
                  </div>
                ))}

                {/* Buttons */}
                <div className="flex justify-end gap-4 mt-6">
                  {/* <button
                    type="submit"
                    className="btn bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors"
                  >
                    Submit
                  </button> */}
                  <button
                    type="button"
                    className="btn bg-gray-200 uppercase text-gray-700 px-6 py-2 rounded-md hover:bg-gray-300 transition-colors"
                    onClick={() => setShowRegisterModal(false)}
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn bg-blue-500 uppercase text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors"
                  >
                    Submit
                  </button>
                </div>
              </Form>
            </Formik>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default AddDept;
