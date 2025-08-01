import React, { useState } from "react";
import { ChequeLists } from "@/api/cheque-request/fetchCheque";

type ChequeTableProps = {
  data: ChequeLists[];
  onViewClick: (id: string) => void;
  onDeleteClick: (id: number) => void;
  loadingId: string | null;
};

const ChequeTable: React.FC<ChequeTableProps> = ({
  data,
  onViewClick,
  onDeleteClick,
  loadingId,
}) => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const openDeleteModal = (id: number) => {
    setPendingDeleteId(id);
    setShowConfirmModal(true);
  };

  const confirmDelete = () => {
    if (pendingDeleteId !== null) {
      onDeleteClick(pendingDeleteId);
      setPendingDeleteId(null);
    }
    setShowConfirmModal(false);
  };
  return (
    <>
      <>
        {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center  backdrop-blur-sm bg-opacity-50">
            <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
              <h2 className="text-lg font-semibold mb-4">Are you sure?</h2>
              <p className="mb-6 text-gray-600">
                Do you really want to delete this cheque? This action cannot be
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
      <div className="overflow-auto rounded-lg shadow-sm border border-gray-200 dark:bg-gray-dark">
        <table className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-white text-black  border-b-gray-400">
            <tr className="text-sm font-medium text-center uppercase">
              <th className="px-4 py-2 ">Serial No</th>
              <th className="px-4 py-2 ">Purpose</th>
              <th className="px-4 py-2 ">Total</th>
              <th className="px-4 py-2 ">Requested By</th>
              <th className="px-4 py-2 ">Date Requested</th>
              <th className="px-4 py-2 ">Status</th>
              <th className="px-4 py-2 ">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="text-center text-gray-500 py-4 dark:bg-gray-dark dark:text-white"
                >
                  No records found.
                </td>
              </tr>
            ) : (
              data.map((cheque, index) => (
                <tr
                  key={cheque.id}
                  className={`transition-colors duration-300 ease-in-out ${
                    index % 2 === 0
                      ? "bg-gray-50 dark:bg-gray-800"
                      : "bg-white dark:bg-gray-900"
                  } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
                >
                  <td className="text-xs text-center">{cheque.serial_no}</td>
                  <td className="text-xs text-center">
                    {/* {cheque.purpose} */}
                    {cheque.purpose.length > 17
                      ? `${cheque.purpose.slice(0, 17)}...`
                      : cheque.purpose}
                  </td>
                  <td className="text-xs text-center">
                    ₱{" "}
                    {Number(cheque?.grand_total || 0).toLocaleString(
                      undefined,
                      {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }
                    )}
                  </td>
                  <td className="text-xs text-center">{cheque.requested_by}</td>
                  <td className="text-xs text-center">
                    {cheque.date_requested}
                  </td>
                  <td className="text-xs text-center">
                    <span
                      className={`py-1 px-3 rounded-full ${
                        cheque.status
                          ? "text-black dark:text-white"
                          : "text-black dark:text-white"
                      }`}
                    >
                      {cheque.status}
                    </span>
                  </td>
                  <td className="text-xs flex gap-2 text-center justify-center py-1 px-4">
                    <button
                      onClick={() => onViewClick(cheque.id as string)}
                      className="hover:cursor-pointer hover:underline  flex items-center gap-2   text-blue-800 border-none px-4 py-2   transition duration-200 uppercase dark:text-white"
                      disabled={loadingId === cheque.id}
                    >
                      {loadingId === cheque.id ? (
                        <span className="w-4 h-4 border-2 border-blue-900 border-t-transparent rounded-full animate-spin dark:text-white"></span>
                      ) : (
                        "View"
                      )}
                    </button>
                    <button
                      // onClick={() => onDeleteClick(cheque.id as number)}
                      onClick={() => openDeleteModal(cheque.id as number)}
                      className=" flex items-center gap-1 hover:underline hover:cursor-pointer  text-red-700 px-3 py-1.5   transition duration-200 uppercase dark:text-white"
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
    </>
  );
};

export default ChequeTable;
