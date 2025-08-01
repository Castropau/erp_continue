"use client";

// import { RequisitionCash } from "@/api/cash-request/fetchCashRequest";
import { DepartmentL } from "@/api/depts/fetchDepartment";
// import { Role } from "@/interfaces/Role";
import EditDept from "../Modal/EditDept";
import { useState } from "react";

type Props = {
  data: DepartmentL[];
  currentPage: number;
  rowsPerPage: number;
  onViewClick: (id: string) => void;
  loadingId: string | null;

  handleDelete: (id: number | string) => void;
  handlePrev: () => void;
  handleNext: () => void;
};

const DepartmentTable: React.FC<Props> = ({
  data,
  currentPage,
  rowsPerPage,
  // loadingId,
  // onViewClick,
  handleDelete,
  handlePrev,
  handleNext,
}) => {
  const [showSuccess] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isDeleting] = useState(false);

  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const openDeleteModal = (id: number) => {
    setPendingDeleteId(id);
    setShowConfirmModal(true);
  };

  const confirmDelete = () => {
    if (pendingDeleteId !== null) {
      handleDelete(pendingDeleteId);
      setPendingDeleteId(null);
    }
    setShowConfirmModal(false);
  };
  const totalPages = Math.ceil(data.length / rowsPerPage);
  const paginatedData = data.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  return (
    <>
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center  backdrop-blur-sm bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
            <h2 className="text-lg font-semibold mb-4">Are you sure?</h2>
            <p className="mb-6 text-gray-600">
              Do you really want to delete this department ? This action cannot
              be undone.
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
              <span>deleted successfully deleted.</span>
            </>
          )}
        </div>
      )}
      <div className="overflow-auto rounded-lg shadow-sm border border-gray-200 dark:bg-gray-dark">
        <table className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-white text-black  border-b-gray-400">
            <tr className="text-sm font-medium text-center uppercase">
              {/* <th className="px-4 py-2">Serial #</th> */}
              <th className="px-4 py-2">Department</th>

              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center text-gray-500 py-4">
                  No records found
                </td>
              </tr>
            ) : (
              paginatedData.map((user, index) => (
                <tr
                  key={user.id}
                  className={`transition-colors duration-300 ease-in-out ${
                    index % 2 === 0
                      ? "bg-gray-50 dark:bg-gray-800"
                      : "bg-white dark:bg-gray-900"
                  } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
                >
                  {/* <td className="text-xs text-center">{user.id}</td> */}

                  <td className="text-xs text-center">{user.department}</td>
                  <td className="text-xs flex gap-2 justify-center">
                    {/* <EditCashRequest id={user.id} /> */}
                    <EditDept id={user.id} />
                    {/* <button
                      onClick={() => onViewClick(user.id as string)}
                      className="hover:underline hover:cursor-pointer flex items-center gap-2   text-blue-800  px-4 py-2 transition duration-200 uppercase"
                      disabled={loadingId === (user.id as string)}
                    >
                      {loadingId === (user.id as string) ? (
                        <span className="w-4 h-4 border-2 border-blue-900 border-t-transparent rounded-full animate-spin"></span>
                      ) : (
                        "View"
                      )}
                    </button> */}
                    <button
                      className="hover:underline hover:cursor-pointer flex items-center gap-1   text-red-700 px-3 py-1.5  text-xs  transition duration-200 uppercase dark:text-white"
                      onClick={() => openDeleteModal(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end items-center gap-1 mt-2 text-sm">
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-700 text-white rounded-md disabled:bg-gray-500 hover:bg-maroon-800 transition"
        >
          Previous
        </button>
        <span className="text-gray-700 dark:text-white">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-700 text-white rounded-md disabled:bg-gray-500 hover:bg-maroon-800 transition"
        >
          Next
        </button>
      </div>
    </>
  );
};

export default DepartmentTable;
