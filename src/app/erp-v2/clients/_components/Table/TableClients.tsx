// components/TableClients.tsx
// import { deleteClients } from "@/api/clients/deleteClients";
import { Clientss } from "@/api/clients/fetchClients";
// import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

// type Column<T> = {
//   header: string;
//   accessor: keyof T;
// };

type Props = {
  data: Clientss[];
  // columns: Column<Clients>[];
  currentPage: number;
  rowsPerPage: number;
  // onView: (id: number) => void;
  deleteClientss: (id: number) => void;
  redirectingId: number | null;
};

const TableClients: React.FC<Props> = ({
  data,
  // columns,
  // currentPage,
  // rowsPerPage,
  // onView,
  deleteClientss,
  // redirectingId,
}) => {
  // const totalPages = Math.ceil(data.length / rowsPerPage);
  // const paginatedData = data.slice(
  //   (currentPage - 1) * rowsPerPage,
  //   currentPage * rowsPerPage
  // );
  // const queryClient = useQueryClient();
  // const [showSuccess, setShowSuccess] = useState(false);
  const [redirecting, setRedirecting] = useState<number | null>(null); // null when not redirecting
  const router = useRouter();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);

  const openDeleteModal = (id: number) => {
    setPendingDeleteId(id);
    setShowConfirmModal(true);
  };

  const confirmDelete = () => {
    if (pendingDeleteId !== null) {
      deleteClientss(pendingDeleteId);
      setPendingDeleteId(null);
    }
    setShowConfirmModal(false);
  };
  // const { mutate: deleteClient } = useMutation({
  //   mutationFn: (id: number) => deleteClients(id),
  //   onSuccess: () => {
  //     console.log("Deleted successfully");
  //     queryClient.invalidateQueries({ queryKey: ["client"] });
  //     setShowSuccess(true); // show alert
  //     setTimeout(() => setShowSuccess(false), 3000);
  //   },
  //   onError: (error) => {
  //     console.error("Error deleting:", error);
  //   },
  // });
  return (
    <>
      <>
        {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center  backdrop-blur-sm bg-opacity-50">
            <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
              <h2 className="text-lg font-semibold mb-4">Are you sure?</h2>
              <p className="mb-6 text-gray-600">
                Do you really want to delete this client? This action cannot be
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
              <th className="px-4 py-2">Client Name</th>
              <th className="px-4 py-2">Contact Person</th>
              <th className="px-4 py-2">Contact Number</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center text-gray-500 py-4">
                  No records found
                </td>
              </tr>
            ) : (
              data?.map((user, index) => (
                <tr
                  key={user.id}
                  className={`transition-colors duration-300 ease-in-out ${
                    index % 2 === 0
                      ? "bg-gray-50 dark:bg-gray-800"
                      : "bg-white dark:bg-gray-900"
                  } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
                >
                  <td className="text-xs text-center">{user.client}</td>
                  <td className="text-xs text-center">{user.contact_person}</td>
                  <td className="text-xs text-center">{user.contact_number}</td>
                  {/* <td className="px-4 py-2 text-center justify-center flex gap-2"> */}
                  <td className=" text-xs flex gap-2 text-center justify-center py-1 px-4">
                    {/* <Link href={`/erp-v2/clients/view/${user.id}`}>
                    <button className="px-3 py-1 text-xs font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600 transition">
                      View
                    </button>
                  </Link> */}
                    <button
                      onClick={() => {
                        setRedirecting(user.id);
                        setTimeout(() => {
                          router.push(`/erp-v2/clients/view/${user.id}`);
                        }, 500); // Optional delay to show the spinner
                      }}
                      className="hover:underline hover:cursor-pointer flex items-center gap-2   text-blue-800  px-4 py-2 transition duration-200 uppercase dark:text-white"
                    >
                      {redirecting === user.id ? (
                        <span className="loading loading-spinner loading-xs dark:text-white"></span>
                      ) : (
                        "View"
                      )}
                    </button>

                    {/* <Link href="/erp-v2/vendors/view">
                    <button className="px-3 py-1 text-xs font-medium text-white bg-red-500 rounded-md hover:bg-red-600 transition">
                      Delete
                    </button>
                  </Link> */}
                    <button
                      className="hover:underline hover:cursor-pointer flex items-center gap-1   text-red-700 px-3 py-1.5  text-xs  transition duration-200 uppercase dark:text-white"
                      // className="uppercase flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-xs shadow transition duration-200"
                      // onClick={() => {
                      //   if (
                      //     confirm("Are you sure you want to delete this clients?")
                      //   ) {
                      //     deleteClient(user.id);
                      //   }
                      // }}
                      onClick={() => openDeleteModal(user.id as number)}
                    >
                      {/* <FaTrash /> */}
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

export default TableClients;
