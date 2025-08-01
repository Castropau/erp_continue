"use client";

// import EditCashRequest from "../Modal/EditCashRequest";
import { RequisitionCash } from "@/api/cash-request/fetchCashRequest";
import { useState } from "react";

type Props = {
  data: RequisitionCash[];
  currentPage: number;
  rowsPerPage: number;
  onViewClick: (id: string) => void;
  loadingId: string | null;

  handleDelete: (id: number | string) => void;
  handlePrev: () => void;
  handleNext: () => void;
};

const CashReqTable: React.FC<Props> = ({
  data,
  currentPage,
  rowsPerPage,
  loadingId,
  onViewClick,
  handleDelete,
  handlePrev,
  handleNext,
}) => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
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
      <div className="overflow-auto rounded-lg shadow-sm border border-gray-200 dark:bg-gray-dark">
        <table className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-white text-black  border-b-gray-400">
            <tr className="text-sm font-medium text-center uppercase">
              <th className="px-4 py-2">Serial #</th>
              <th className="px-4 py-2">Instruction</th>
              <th className="px-4 py-2">Total</th>
              <th className="px-4 py-2">Requested by</th>
              <th className="px-4 py-2">Date Requested</th>
              <th className="px-4 py-2">Status</th>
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
                  <td className="text-xs text-center">{user.serial_no}</td>
                  <td className="text-xs text-center">
                    {user.special_instructions.length > 17
                      ? `${user.special_instructions.slice(0, 17)}...`
                      : user.special_instructions}
                  </td>

                  <td className="text-xs text-center">{user.grand_total}</td>
                  <td className="text-xs text-center">{user.requested_by}</td>
                  <td className="text-xs text-center">{user.date_requested}</td>
                  <td className="text-xs text-center">
                    <span
                      className={`${
                        user.status
                          ? " text-black dark:text-white"
                          : " text-black dark:text-white"
                      } py-1 px-3 rounded-full`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="text-xs flex gap-2 justify-center">
                    {/* <EditCashRequest id={user.id} /> */}
                    <button
                      onClick={() => onViewClick(user.id as string)}
                      className="hover:underline hover:cursor-pointer flex items-center gap-2   text-blue-800  px-4 py-2 transition duration-200 uppercase dark:text-white"
                      disabled={loadingId === (user.id as string)}
                    >
                      {loadingId === (user.id as string) ? (
                        <span className="w-4 h-4 border-2 border-blue-900 border-t-transparent rounded-full animate-spin  dark:text-white"></span>
                      ) : (
                        "View"
                      )}
                    </button>
                    <button
                      className="hover:underline hover:cursor-pointer flex items-center gap-1   text-red-700 px-3 py-1.5  text-xs  transition duration-200 uppercase dark:text-white"
                      // onClick={() => handleDelete(user.id)}
                      onClick={() => openDeleteModal(user.id as number)}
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

      {/* modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center  backdrop-blur-sm bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
            <h2 className="text-lg font-semibold mb-4">Are you sure?</h2>
            <p className="mb-6 text-gray-600">
              Do you really want to delete this cash? This action cannot be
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
    </>
  );
};

export default CashReqTable;
