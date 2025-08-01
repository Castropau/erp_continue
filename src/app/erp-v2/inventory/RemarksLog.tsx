"use client";

import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
// import { FetchInventories, Inventories } from "@/api/inventory/Inventory";
// import InventoryCard from "./_components/Card";
// import AddLocation from "./_components/Modal/AddLocation";
import { AllLocation } from "@/api/inventory/fetchLocations";

export default function RemarksLog() {
  // const [searchTerm, setSearchTerm] = useState("");
  // const [currentPage, setCurrentPage] = useState(1);
  // const [isClicked, setIsClicked] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  // const { isLoading, error, data } = useQuery<Inventories[]>({
  //   queryKey: ["inventory"],
  //   queryFn: FetchInventories,
  // });
  interface InventoryItem {
    id: number;
    location?: string;
    category?: string;
  }

  const {
    isLoading: isLocationLoading,
    // error: locationError,
    data: location,
  } = useQuery({
    queryKey: ["asd"],
    queryFn: AllLocation,
    // refetchInterval: 1000,
  });

  const handleExcel = () => {
    console.log("test");
  };
  // if (isLoading) return <div>Loading...</div>;
  // if (error instanceof Error)
  //   return <div>An error has occurred: {error.message}</div>;

  return (
    // <button
    //   className={`btn ${
    //     isClicked ? "bg-blue-500 text-white" : "bg-transparent text-blue-500"
    //   }`}
    //   onClick={() => setIsClicked(!isClicked)}
    // >
    //   RemarksLogsss
    // </button>

    <div className="bg-white p-4 rounded-lg dark:bg-gray-700 dark:text-white">
      {/* <AddLocation /> */}
      <button
        onClick={handleExcel}
        // className="btn bg-blue-700 text-white uppercase"
        className="btn bg-green-600 mb-2 hover:bg-green-700 text-white font-semibold uppercase"
      >
        export to excel
      </button>
      {isItemModalOpen && selectedItem && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded shadow-md w-[400px]">
            <h2 className="text-lg font-semibold mb-4">Edit Location</h2>
            <p className="mb-4">
              Current location:{" "}
              <span className="font-medium text-blue-600">
                {selectedItem.location}
              </span>
            </p>
            <div className="flex justify-end">
              <button
                className="btn btn-secondary mr-2"
                onClick={() => setIsItemModalOpen(false)}
              >
                Close
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  console.log("Update location logic here:", selectedItem);
                  setIsItemModalOpen(false);
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {isLocationLoading ? (
        <div>Loading locations...</div>
      ) : (
        <table className="table w-full border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-white text-black  border-b-gray-400">
            <tr className="text-sm font-medium text-center uppercase">
              <th className="p-2 text-center">Location</th>
              <th className="p-2 text-center">action</th>
              <th className="p-2 text-center">action</th>
              <th className="p-2 text-center">action</th>
              <th className="p-2 text-center">action</th>
              <th className="p-2 text-center">action</th>
              <th className="p-2 text-center">action</th>
            </tr>
          </thead>
          <tbody>
            {location?.map((location, index) => (
              <tr
                key={location.id}
                className={`transition-colors duration-300 ease-in-out ${
                  index % 2 === 0
                    ? "bg-gray-50 dark:bg-gray-800"
                    : "bg-white dark:bg-gray-900"
                } text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700`}
              >
                <td className="p-2 text-center">{location.location}</td>
                <td className="p-2 text-center">{location.location}</td>
                <td className="p-2 text-center">{location.location}</td>
                <td className="p-2 text-center">{location.location}</td>
                <td className="p-2 text-center">{location.location}</td>
                <td className="p-2 text-center">{location.location}</td>

                <td className="p-2 text-center">
                  <button
                    className="text-blue-600 hover:cursor-pointer hover:underline hover:text-blue-700 text-xs uppercase font-medium dark:text-white"
                    onClick={() => {
                      setSelectedItem(location);
                      setIsItemModalOpen(true);
                    }}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
