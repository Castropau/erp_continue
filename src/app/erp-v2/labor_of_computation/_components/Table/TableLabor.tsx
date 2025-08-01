import React, { useState } from "react";
// import { ChequeLists } from "@/api/cheque-request/fetchCheque";
import { LaborComputation } from "@/api/labor_of_computation/LaborOfComputations";
// import EditLabor from "../Modal/EditLabor";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DeleteLabor } from "@/api/labor_of_computation/deleteLabor";

type TableLaborProps = {
  data: LaborComputation[];
  onViewClick: (id: string) => void;
  loadingId: string | null;
};

const TableLabor: React.FC<TableLaborProps> = ({
  data,
  loadingId,
  onViewClick,
}) => {
  // const [deletingId, setDeletingId] = useState<number | null>(null);
  const queryClient = useQueryClient();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const openDeleteModal = (id: number) => {
    setPendingDeleteId(id);
    setShowConfirmModal(true);
  };

  const confirmDelete = () => {
    if (pendingDeleteId !== null) {
      deletedLabor(pendingDeleteId);
      setPendingDeleteId(null);
    }
    setShowConfirmModal(false);
  };
  const { mutate: deletedLabor } = useMutation({
    mutationFn: (id: number) => DeleteLabor(id),

    onMutate: () => {
      setIsDeleting(true); // Show spinner + "Deleting..."
      setShowSuccess(true); // Show alert
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["labor"] });
      // setShowSuccess(true);
      setIsDeleting(false); // Switch from spinner to success message

      setTimeout(() => setShowSuccess(false), 3000);
      // setDeletingId(null); // Reset loading
    },
    onError: (error) => {
      console.error("Error deleting:", error);
      setIsDeleting(false);
      setShowSuccess(false);
    },
  });
  return (
    <>
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center  backdrop-blur-sm bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
            <h2 className="text-lg font-semibold mb-4">Are you sure?</h2>
            <p className="mb-6 text-gray-600">
              Do you really want to delete this labor ? This action cannot be
              undone.
            </p>

            <div className="flex justify-end gap-4">
              <button
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
                onClick={() => setShowConfirmModal(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                // onClick={() => {
                //   if (selectedBomId !== null) {
                //     deleteBoms(selectedBomId);
                //   }
                //   setShowConfirmModal(false);
                // }}
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
      {/* {showSuccess && (
        <div
          role="alert"
          className="alert alert-success mb-4 flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-md transition-opacity duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 shrink-0 stroke-current"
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
          <span>labor successfully deleted.</span>
        </div>
      )} */}
      {showSuccess && (
        <div
          role="alert"
          className="alert alert-success transition-opacity duration-500 mb-2 fixed top-5 right-5 shadow-lg z-50 w-fit flex items-center gap-2"
        >
          {isDeleting ? (
            <>
              <span className="loading loading-spinner loading-sm"></span>
              <span>Deleting...</span>
            </>
          ) : (
            <>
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
              <span>labor successfully deleted.</span>
            </>
          )}
        </div>
      )}
      <div className="overflow-auto rounded-lg shadow-sm border border-gray-200 dark:bg-gray-dark">
        <table className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-white text-black  border-b-gray-400">
            <tr className="text-sm font-medium text-center uppercase">
              <th className="px-4 py-2">Labor No</th>
              <th className="px-4 py-2">BOM</th>
              <th className="px-4 py-2">Project Name</th>
              <th className="px-4 py-2">Project duration</th>

              <th className="px-4 py-2">System</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="text-center text-gray-500 py-6 dark:bg-gray-dark dark:text-white"
                >
                  No records found
                </td>
              </tr>
            ) : (
              data?.map((labor, index) => (
                <tr
                  key={labor.id}
                  className={`transition-colors duration-300 ease-in-out ${
                    index % 2 === 0
                      ? "bg-gray-50 dark:bg-gray-800"
                      : "bg-white dark:bg-gray-900"
                  } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
                >
                  <td className="text-xs text-center">{labor.lc_no}</td>
                  <td className="text-xs text-center">{labor.bom}</td>
                  <td className="text-xs text-center">{labor.project_name}</td>
                  <td className="text-xs text-center">
                    {labor.project_duration}
                  </td>

                  <td className="text-xs text-center">{labor.system}</td>
                  {/* <td className="px-4 py-2 text-center"> */}
                  <td className=" text-xs flex gap-2 text-center justify-center py-1 px-4">
                    {/* <div className="inline-flex gap-2 items-center justify-center"> */}
                    {/* <EditLabor id={labor.id} /> */}
                    <button
                      onClick={() => onViewClick(labor.id as string)}
                      className="hover:underline hover:cursor-pointer flex items-center gap-2   text-blue-800  px-4 py-2 transition duration-200 uppercase dark:text-white"
                      disabled={loadingId === labor.id}
                    >
                      {loadingId === labor.id ? (
                        <span className="w-4 h-4 border-2 border-blue-900 border-t-transparent rounded-full animate-spin dark:text-white"></span>
                      ) : (
                        "View"
                      )}
                    </button>
                    {/* <ModuleAccess /> */}
                    {/* <button
                           onClick={() => {
                             if (
                               confirm(
                                 "Are you sure you want to delete this labor?"
                               )
                             ) {
                               deletedLabor(labor.id);
                             }
                           }}
                           className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-xs shadow transition duration-200"
                         >
                           <FaTrash /> Delete
                         </button> */}
                    <button
                      className="hover:underline hover:cursor-pointer flex items-center gap-1   text-red-700 px-3 py-1.5  text-xs  transition duration-200 uppercase dark:text-white"
                      // className="uppercase flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-xs shadow transition duration-200"
                      // onClick={() => {
                      //   if (
                      //     confirm("Are you sure you want to delete this labor?")
                      //   ) {
                      //     deletedLabor(labor.id as number);
                      //   }
                      // }}
                      // disabled={deletingId === labor.id}
                      onClick={() => openDeleteModal(labor.id as number)}
                    >
                      {/* {deletingId === labor.id ? (
                        <span className="loading loading-spinner loading-xs"></span>
                      ) : (
                        <>
                          Delete
                        </>
                      )} */}
                      delete
                    </button>
                    {/* </div> */}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default TableLabor;
