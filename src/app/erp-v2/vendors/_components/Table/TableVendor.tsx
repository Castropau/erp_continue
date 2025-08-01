import React, { useState } from "react";
import { Vendor } from "@/api/vendor/fetchVendor";

type Props = {
  vendors: Vendor[]; // <-- Already paginated!
  currentPage: number;
  rowsPerPage: number;
  onView: (id: number) => void;
  handleDelete: (id: number) => void;
  redirectingId: number | null;
  handlePrev: () => void;
  handleNext: () => void;
};

const TableVendor: React.FC<Props> = ({
  vendors,
  // currentPage,
  // rowsPerPage,
  onView,
  handleDelete,
  redirectingId,
  // handlePrev,
  // handleNext,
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
  return (
    <>
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center  backdrop-blur-sm bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
            <h2 className="text-lg font-semibold mb-4">Are you sure?</h2>
            <p className="mb-6 text-gray-600">
              Do you really want to delete this vendor? This action cannot be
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
      <div className="overflow-auto rounded-lg shadow-sm border border-gray-200 dark:bg-gray-dark">
        <table className="table table-xs w-full border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-white text-black  border-b-gray-400">
            <tr className="text-sm font-medium text-center uppercase">
              <th className="px-4 py-2">Vendor</th>
              <th className="px-4 py-2">Contact Number</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendors.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-4 text-gray-500">
                  No records found
                </td>
              </tr>
            ) : (
              vendors.map((vendor, index) => (
                <tr
                  key={vendor.id}
                  className={`transition-colors duration-300 ease-in-out ${
                    index % 2 === 0
                      ? "bg-gray-50 dark:bg-gray-800"
                      : "bg-white dark:bg-gray-900"
                  } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
                >
                  <td className="text-xs text-center">{vendor.vendor}</td>
                  <td className="text-xs text-center">
                    {vendor.contact_number}
                  </td>
                  <td className="text-xs text-center">{vendor.email}</td>
                  <td className="text-xs flex gap-2 justify-center py-1 px-4">
                    <button
                      onClick={() => onView(vendor.id)}
                      className="hover:underline hover:cursor-pointer flex items-center gap-2   text-blue-800  px-4 py-2 transition duration-200 uppercase dark:text-white"
                    >
                      {redirectingId === vendor.id ? (
                        <span className="loading loading-spinner loading-xs dark:text-white"></span>
                      ) : (
                        "View"
                      )}
                    </button>
                    <button
                      // onClick={() => handleDelete(vendor.id)}
                      onClick={() => openDeleteModal(vendor.id as number)}
                      className="hover:underline hover:cursor-pointer flex items-center gap-1   text-red-700 px-3 py-1.5  text-xs  transition duration-200 uppercase dark:text-white"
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

export default TableVendor;
