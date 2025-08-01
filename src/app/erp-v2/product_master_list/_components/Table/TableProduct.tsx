import React, { useState } from "react";
// import { ChequeLists } from "@/api/cheque-request/fetchCheque";
// import { useRouter } from "next/navigation";
// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { deleteMaterial } from "@/api/withdraw-materials/deleteMaterials";
// import { Withdraw } from "@/api/withdraw-materials/fetchWithdraw";
import { Item } from "@/api/product_master_list/fetchItem";
// import EditProduct from "../Modal/EditProduct";
// import { deleteMaster } from "@/api/product_master_list/deleteMasterList";

type TableProductProps = {
  data: Item[];
  onViewClick: (id: string) => void;
  loadingId: string | null;
  // deleteMasterList;
  deleteMasterList: (id: number) => void;
};

const TableProduct: React.FC<TableProductProps> = ({
  data,
  loadingId,
  onViewClick,
  deleteMasterList,
}) => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const openDeleteModal = (id: number) => {
    setPendingDeleteId(id);
    setShowConfirmModal(true);
  };

  const confirmDelete = () => {
    if (pendingDeleteId !== null) {
      deleteMasterList(pendingDeleteId);
      setPendingDeleteId(null);
    }
    setShowConfirmModal(false);
  };
  // const [isLoadings, setIsLoading] = useState(false);
  // const router = useRouter();
  // const queryClient = useQueryClient();
  // const [showSuccess, setShowSuccess] = useState(false);

  // const [redirecting, setRedirecting] = useState<number | null>(null); // null when not redirecting
  // const handleRedirect = () => {
  //   setIsLoading(true);
  //   router.push("/erp-v2/withdraw_materials/add-material-request");
  // };
  // const { mutate: deleteMasterList } = useMutation({
  //   mutationFn: (id: number) => deleteMaster(id),
  //   onSuccess: () => {
  //     console.log("Deleted successfully");
  //     queryClient.invalidateQueries({ queryKey: ["master_list"] });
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
                Do you really want to delete this withdraw material?? This
                action cannot be undone.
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
              <th className="px-4 py-2">Item #</th>
              <th className="px-4 py-2">Item Name</th>
              <th className="px-4 py-2">Description</th>
              <th className="px-4 py-2">Supplier</th>
              <th className="px-4 py-2">Brand</th>
              <th className="px-4 py-2">Model</th>
              <th className="px-4 py-2">SRP</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="text-center text-gray-500 py-4 dark:bg-gray-dark dark:text-white"
                >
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
                  <td className="text-xs text-center">{user.item_no}</td>
                  <td className="text-xs text-center">{user.item}</td>
                  <td className="text-xs text-center">{user.description}</td>
                  <td className="text-xs text-center">{user.vendor}</td>
                  <td className="text-xs text-center">{user.brand}</td>
                  <td className="text-xs text-center">{user.model}</td>
                  <td className="text-xs text-center">{user.srp}</td>
                  {/* <td className="px-4 py-2 text-center"> */}
                  <td className=" text-xs flex gap-1 text-center justify-center py-1 px-4">
                    {/* <div className="inline-flex items-center justify-center gap-2"> */}
                    {/* <EditProduct id={user.id} /> */}
                    <button
                      onClick={() => onViewClick(user.id as string)}
                      className="hover:underline hover:cursor-pointer flex items-center gap-2   text-blue-800  px-4 py-2 transition duration-200 uppercase dark:text-white"
                      disabled={loadingId === user.id}
                    >
                      {loadingId === user.id ? (
                        <span className="w-4 h-4 border-2 border-blue-900 border-t-transparent rounded-full animate-spin dark:text-white"></span>
                      ) : (
                        "View"
                      )}
                    </button>
                    {/* <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-red-500 rounded-md hover:bg-red-600 transition">
                       <FaTrash className="w-4 h-4" />
                       Delete
                     </button> */}
                    <button
                      className="hover:underline hover:cursor-pointer flex items-center gap-1   text-red-700 px-3 py-1.5  text-xs  transition duration-200 uppercase dark:text-white"
                      // className="uppercase flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-xs shadow transition duration-200"
                      // onClick={() => {
                      //   if (
                      //     confirm(
                      //       "Are you sure you want to delete this cash request?"
                      //     )
                      //   ) {
                      //     deleteMasterList(user.id as number);
                      //   }
                      // }}
                      onClick={() => openDeleteModal(user.id as number)}
                    >
                      {/* <FaTrash /> */}
                      Delete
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

export default TableProduct;
