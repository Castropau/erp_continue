import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  fetchCashRequest,
  RequisitionCash,
} from "@/api/cash-request/fetchCashRequest";
import { deleteCashRequest } from "@/api/cash-request/deleteCash";
// import AddCashRequest from "./_components/Modal/AddCashRequest";
import SearchInput from "./_components/Search/SearchInput";
import CashReqTable from "./_components/Table/CashReqTable";
import LoadingPage from "@/components/Loading/LoadingPage";
import Link from "next/link";
import ServerError from "@/components/Error/ServerError";
import { useRouter } from "next/navigation";

export default function CashRequest() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const [showSuccess, setShowSuccess] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  // const [showSuccess, setShowSuccess] = useState(false);
  const queryClient = useQueryClient();
  const handleViewClick = (id: string) => {
    setLoadingId(id);
    setTimeout(() => router.push(`/erp-v2/cash-request/edit-cash/${id}`), 300);
  };
  const {
    data: datas = [],
    isLoading: loading,
    error,
  } = useQuery<RequisitionCash[]>({
    queryKey: ["cash"],
    queryFn: fetchCashRequest,
  });

  const filteredData = datas.filter((data) =>
    Object.values(data).some(
      (val) =>
        typeof val == "string" &&
        val.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // const handleDelete = (id: number | string) => {
  //   if (confirm("Are you sure you want to delete this cash request?")) {
  //     deleteCash(id as number);
  //   }
  // };
  const handleDelete = (id: number | string) => {
    deleteCash(id as number);
  };

  // const { mutate: deleteCash } = useMutation({
  //   mutationFn: deleteCashRequest,
  //   onSuccess: () => {
  //     queryClient.invalidateQueries({ queryKey: ["cash"] });
  //     setShowSuccess(true);
  //     setTimeout(() => setShowSuccess(false), 3000);
  //   },
  //   onError: (err) => {
  //     console.error("Failed to delete:", err);
  //   },
  // });
  // const { mutate: deleteCash } = useMutation({
  //   mutationFn: (id: number) => deleteCashRequest(id),
  //   // onMutate: () => {
  //   //   setIsLoading(true);
  //   // },
  //   onSuccess: () => {
  //     console.log("Deleted successfully");
  //     queryClient.invalidateQueries({ queryKey: ["cash"] });
  //     setShowSuccess(true);
  //     setTimeout(() => setShowSuccess(false), 3000);
  //     setIsLoading(false);
  //   },
  //   onError: (error) => {
  //     console.error("Error deleting cash:", error);
  //     setIsLoading(false);
  //   },
  // });
  const { mutate: deleteCash } = useMutation({
    mutationFn: (id: number) => deleteCashRequest(id),
    onMutate: () => {
      setIsDeleting(true); // Show spinner + "Deleting..."
      setShowSuccess(true); // Show alert
    },
    onSuccess: () => {
      console.log("Deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["cash"] });

      setIsDeleting(false); // Switch from spinner to success message

      // Hide success alert after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    },
    onError: (error) => {
      console.error("Error deleting cash:", error);
      setIsDeleting(false);
      setShowSuccess(false);
    },
  });

  if (loading) return <LoadingPage />;
  // if (error instanceof Error) return <div>Error: {error.message}</div>;
  if (error instanceof Error) return <ServerError />;

  return (
    <div className="overflow-x-auto">
      {/* {showSuccess && (
        <div
          className={`alert alert-success transition-opacity duration-500
         
           mb-2 fixed top-5 right-5 shadow-lg z-50 w-fit`}
        >
          Cash request successfully deleted.
        </div>
      )} */}

      {/* {showSuccess && (
        <div
          role="alert"
          className={`alert alert-success transition-opacity duration-500
             mb-2 fixed top-5 right-5 shadow-lg z-50 w-fit`}
        >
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
          <span> Cash request successfully deleted.</span>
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
              <span>Cash request successfully deleted.</span>
            </>
          )}
        </div>
      )}

      {/* {showSuccess && (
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
          <span>{isLoading ? "Deleting..." : "Deleted successfully!"}</span>
        </div>
      )} */}

      <div className="flex flex-col md:flex-row justify-start items-center gap-2 mb-2">
        {/* Left: Search */}
        <div className="w-full md:w-auto">
          <SearchInput
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            setCurrentPage={setCurrentPage}
          />
        </div>
        <div className="flex gap-2">
          <Link href="/erp-v2/cash-request/requisition-list">
            <button className="btn bg-blue-700  text-white uppercase whitespace-nowrap">
              Selection Config
            </button>
          </Link>
          <Link href="/erp-v2/cash-request/add-cash-request">
            <button className="btn bg-blue-500  text-white uppercase whitespace-nowrap">
              Add Cash
            </button>
          </Link>
        </div>

        {/* Center: Title */}
        <h1 className="text-xl ml-50 md:text-2xl font-semibold text-gray-800 dark:text-white text-center uppercase tracking-wide">
          Cash Requests
        </h1>

        {/* Right: Buttons */}
        {/* <div className="flex gap-2">
          <Link href="/erp-v2/cash-request/requisition-list">
            <button className="btn bg-white text-black border border-black uppercase whitespace-nowrap">
              Selection Config
            </button>
          </Link>
          <Link href="/erp-v2/cash-request/add-cash-request">
            <button className="btn bg-white text-black border border-black uppercase whitespace-nowrap">
              Add Cash
            </button>
          </Link>
        </div> */}
      </div>

      {/* <h1 className="text-2xl font-semibold text-gray-800 mb-1 uppercase tracking-wide dark:text-white">
        Cash Requests
      </h1> */}
      {/* <p>asd2</p> */}
      <div className="flex items-start gap-2 mb-4 text-gray-500">
        <span className="font-semibold dark:text-white">NOTE:</span>
        <p className="text-gray-500 break-all dark:text-white">
          LoreLoremLoremLoremLoremLoreLoreLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremmLoremLoremLoremLoLoreLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremLoremremLoremLoremLoremLoremLoremLoremLoremLoremLorem...
        </p>
      </div>
      <CashReqTable
        onViewClick={handleViewClick}
        loadingId={loadingId}
        data={filteredData}
        currentPage={currentPage}
        rowsPerPage={rowsPerPage}
        handleDelete={handleDelete}
        handlePrev={() => currentPage > 1 && setCurrentPage((p) => p - 1)}
        handleNext={() =>
          currentPage < Math.ceil(filteredData.length / rowsPerPage) &&
          setCurrentPage((p) => p + 1)
        }
      />
    </div>
  );
}
