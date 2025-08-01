"use client";

import { useQuery } from "@tanstack/react-query";

/** api */
import { fetchUserList } from "@/api/User/fetchUserList";
import { fetchRoleData } from "@/api/Roles/Roles";
import {
  fetchCashRequest,
  RequisitionCash,
} from "@/api/cash-request/fetchCashRequest";
// import { FetchItems, Items } from "@/api/inventory/Items";

/** components */
// import DashboardCard from "./_components/Card/card";
// import StatisticsChart from "./_components/Chart/StatisticsChart";
import ServerError from "@/components/Error/ServerError";
import LoadingSpinner from "@/components/Loading/LoadingSpinner";
import React from "react";
import Link from "next/link";
import {
  FaBox,
  // FaBoxOpen,
  FaBullhorn,
  // FaClock,
  FaUsers,
} from "react-icons/fa6";
import {
  // FaCheckCircle,
  // FaListAlt,
  // FaRedo,
  FaShoppingCart,
  // FaTimesCircle,
} from "react-icons/fa";
import {
  ChequeLists,
  fetchChequesLists,
} from "@/api/cheque-request/fetchCheque";
import { fetchQuoList, Quatations } from "@/api/quotation/fetchQuo";
import {
  fetchPurchaseList,
  PurchaseOrder,
} from "@/api/purchase-order/fetchPurchase";
// import { FetchItemInventory, Item } from "@/api/inventory/fetchItemNumber";
import { FetchInventories, Inventories } from "@/api/inventory/Inventory";
// import { useRouter } from "next/navigation";

export default function User() {
  const {
    isLoading,
    error,
    data: users,
  } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUserList,
  });

  const { data: roleList, error: rolerror } = useQuery({
    queryKey: ["roles"],
    queryFn: fetchRoleData,
  });

  const { data: cashRequests, error: casherror } = useQuery<RequisitionCash[]>({
    queryKey: ["cash"],
    queryFn: fetchCashRequest,
  });

  const { data: items, error: inventoryerror } = useQuery<Inventories[]>({
    queryKey: ["inventory"],
    queryFn: FetchInventories,
  });

  const { data: cheque } = useQuery<ChequeLists[]>({
    queryKey: ["item"],
    queryFn: fetchChequesLists,
  });
  const { data: quotation, error: quotationError } = useQuery<Quatations[]>({
    queryKey: ["quotation"],
    queryFn: fetchQuoList,
  });

  const { data: purchase, error: purchaseerror } = useQuery<PurchaseOrder[]>({
    queryKey: ["purchase"],
    queryFn: fetchPurchaseList,
  });
  // const [selectedValue, setSelectedValue] = useState("");

  // const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  //   setSelectedValue(e.target.value);
  // };

  // Handle loading and error
  // if (isLoading) return <LoadingSpinner />;
  // if (
  //   error &&
  //   rolerror &&
  //   casherror &&
  //   inventoryerror &&
  //   quotationError &&
  //   purchaseerror
  // )
  //   return <ServerError />;

  // Greeting
  const hours = new Date().getHours();
  const greeting =
    hours < 12
      ? "Good morning"
      : hours >= 18
      ? "Good evening"
      : "Good afternoon";

  // User stats
  const usersCount = users?.filter((u) => u.id).length || 0;
  const departmentCount = new Set(users?.map((u) => u.department)).size;
  const roleCount = new Set(roleList?.map((r) => r.role)).size;

  // Inventory stats
  const totalInventory = items?.length || 0;
  const outOfStockCount = items?.filter((item) => item.id === 0).length || 0;
  const returnCount = items?.filter((item) => item.id).length || 0;

  // Cash request stats
  const cashCount = cashRequests?.length || 0;

  const quotationCount = quotation?.filter((item) => item.id).length || 0;
  // const quotationCountNow = quotation?.filter((item) => item.date_created).length || 0;
  const today = new Date();
  const todayString = today.toISOString().split("T")[0]; // e.g., "2025-06-25"

  const quotationCountNow =
    quotation?.filter((item) => {
      const itemDate = new Date(item.date_created).toISOString().split("T")[0];
      return itemDate === todayString;
    }).length || 0;
  const now = new Date();
  const startOfWeek = new Date(now);
  const endOfWeek = new Date(now);

  // Set start of week (Monday)
  startOfWeek.setDate(now.getDate() - now.getDay() + 1);
  startOfWeek.setHours(0, 0, 0, 0);

  // Set end of week (Sunday)
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  const quotationCountThisWeek =
    quotation?.filter((item) => {
      const itemDate = new Date(item.date_created);
      return itemDate >= startOfWeek && itemDate <= endOfWeek;
    }).length || 0;

  const purchaseCountNow =
    purchase?.filter((item) => {
      const itemDate = new Date(item.date_created).toISOString().split("T")[0];
      return itemDate === todayString;
    }).length || 0;

  const purchaseCountThisWeek =
    purchase?.filter((item) => {
      const itemDate = new Date(item.date_created);
      return itemDate >= startOfWeek && itemDate <= endOfWeek;
    }).length || 0;
  const purchaseCount = purchase?.length || 0;
  // const chequeCount = new Set(cheque?.map((r) => r.id)).size;
  // const chequeCount = cheque?.filter((u) => u.id).length || 0;

  const chequeCount = cheque?.filter((item) => item.id).length || 0;
  // const chequeTotal =
  //   cheque?.reduce((sum, item) => sum + Number(item.grand_total || 0), 0) || 0;
  const chequeTotal =
    cheque?.reduce((sum, item) => sum + Number(item.grand_total || 0), 0) || 0;

  const formattedChequeTotal = chequeTotal.toLocaleString();

  const chequeCountPending =
    cheque?.filter((item) => item.status == "Pending").length || 0;
  const chequeCountRevised =
    cheque?.filter((item) => item.status == "Revised").length || 0;
  const chequeCountApproved =
    cheque?.filter((item) => item.status == "Approved").length || 0;
  // const chequeCountNoted =
  //   cheque?.filter((item) => item.status == "Noted").length || 0;
  // const chequeCountCancelled =
  //   cheque?.filter((item) => item.status == "Cancelled").length || 0;

  const cashPendingCount =
    cashRequests?.filter((item) => item.status == "Pending").length || 0;
  const cashRevisedCount =
    cashRequests?.filter((item) => item.status == "Revised").length || 0;

  const cashApprovedCount =
    cashRequests?.filter((item) => item.status == "Approved").length || 0;

  const cashCancelledCount =
    cashRequests?.filter((item) => item.status == "Cancelled").length || 0;
  // const uniqueCheque = new Set(cheque?.map((user) => user.id));
  // const chequeCount = uniqueCheque.size;
  // const router = useRouter();

  // const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  //   const id = e.target.value;
  //   setSelectedValue(id);
  //   if (id) {
  //     router.push(`/erp-v2/cash-request/edit-cash/${id}`);
  //   }
  // };
  if (isLoading) return <LoadingSpinner />;
  if (
    error ||
    rolerror ||
    casherror ||
    inventoryerror ||
    quotationError ||
    purchaseerror
  )
    return <ServerError />;
  return (
    // <div className="min-h-screen px-4 py-6 dark:bg-gray-900 ">
    // <div className="min-h-screen px-4">
    <div className="min-h-screen px-4 py-6  ">
      <span className="text-gray-600 dark:text-gray-300 text-sm">
        {greeting}
      </span>
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        ERP Dashboard
      </h1>

      {/* Overview Section - Full Width and Highlighted */}
      <div className="mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-700 rounded-xl p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-blue-800 dark:text-white mb-4">
            Overview
          </h2>
          <div className="flex flex-wrap gap-6 justify-start">
            {[
              {
                icon: <FaUsers size={18} />,
                label: "Users",
                count: usersCount,
                href: "/erp-v2/user",
              },
              {
                icon: <FaBox size={18} />,
                label: "Departments",
                count: departmentCount,
                href: "/erp-v2/user/department",
              },
              {
                icon: <FaShoppingCart size={18} />,
                label: "Roles",
                count: roleCount,
                href: "/erp-v2/user/roles",
              },
              {
                icon: <FaShoppingCart size={18} />,
                label: "Cheque Total",
                count: formattedChequeTotal,
                href: "/erp-v2/cheque-request",
              },
              {
                icon: <FaBullhorn size={18} />,
                label: "Announcements",
                count: roleCount,
              },
            ].map((item, idx) => {
              const card = (
                <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 rounded-md px-3 py-2 shadow-sm min-w-[140px] hover:shadow-md transition cursor-pointer">
                  <div className="text-blue-600 dark:text-blue-400">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 dark:text-white">
                      {item.label}
                    </div>
                    <div className="font-semibold text-sm text-gray-900 dark:text-white">
                      {item.count}
                    </div>
                  </div>
                </div>
              );

              return item.href ? (
                <Link href={item.href} key={idx}>
                  {card}
                </Link>
              ) : (
                <div key={idx}>{card}</div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex items-start gap-2 mb-4 text-gray-500">
        <span className="font-semibold dark:text-white">NOTE:</span>
        <p className="text-gray-500 break-all dark:text-white">
          This page each icon below can click to view more details
        </p>
      </div>
      {/* Grid for Other Sections */}
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"> */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4">
        {[
          {
            title: "Cash Requisition",
            items: [
              {
                // icon: <FaListAlt size={16} />,
                icon: "Requests",
                count: cashCount,
                href: "/erp-v2/cash-request",
                label: "Requests",
              },
              {
                // icon: <FaClock size={16} />,
                icon: "Pending",
                count: cashPendingCount,
                href: "/erp-v2/cash-request",
                label: "Pending",
              },
              {
                // icon: <FaRedo size={16} />,
                icon: "Revised",
                count: cashRevisedCount,
                href: "/erp-v2/cash-request",
                label: "Revised",
              },
              {
                // icon: <FaCheckCircle size={16} />,
                icon: "Approved",
                count: cashApprovedCount,
                href: "/erp-v2/cash-request",
                label: "Approved",
              },
              {
                // icon: <FaTimesCircle size={16} />,
                icon: "Cancelled",
                count: cashCancelledCount,
                href: "/erp-v2/cash-request",
                label: "Cancelled",
              },
            ],
          },
          {
            title: "Inventory",
            items: [
              {
                // icon: <FaListAlt size={16} />,
                icon: "Items",
                count: totalInventory,
                href: "/erp-v2/inventory",
                label: "Items",
              },
              {
                // icon: <FaBoxOpen size={16} />,
                icon: "No stocks items",
                count: outOfStockCount,
                href: "/erp-v2/inventory",
                label: "No stocks items",
              },
              {
                // icon: <FaRedo size={16} />,
                icon: "Items return",
                count: returnCount,
                href: "/erp-v2/inventory",
                label: "Items return",
              },
            ],
          },
          {
            title: "Material Requisition",
            items: [
              {
                // icon: <FaClock size={16} />,
                icon: "Total",
                count: totalInventory,
                href: "/erp-v2/material-requisition",
                label: "Total",
              },
              {
                // icon: <FaRedo size={16} />,
                icon: "Pending",
                count: outOfStockCount,
                href: "/erp-v2/material-requisition",
                label: "Pending",
              },
              {
                // icon: <FaCheckCircle size={16} />,
                icon: "Approved",
                count: returnCount,
                href: "/erp-v2/material-requisition",
                label: "Approved",
              },
              {
                // icon: <FaTimesCircle size={16} />,
                icon: "Cancelled",
                count: returnCount,
                href: "/erp-v2/material-requisition",
                label: "Cancelled",
              },
            ],
          },
          {
            title: "Cheque Requisition",
            items: [
              {
                // icon: <FaListAlt size={16} />,
                icon: "Total",
                count: chequeCount,
                href: "/erp-v2/cheque-request",
                label: "Total",
              },
              {
                // icon: <FaShoppingCart size={16} />,
                icon: "Revised",
                count: formattedChequeTotal,
                href: "/erp-v2/cheque-request",
                label: "Revised",
              },
              {
                // icon: <FaClock size={16} />,
                icon: "Pending",
                count: chequeCountPending,
                href: "/erp-v2/cheque-request",
                label: "Pending",
              },
              {
                // icon: <FaRedo size={16} />,
                icon: "Approved",
                count: chequeCountRevised,
                href: "/erp-v2/cheque-request",
                label: "Approved",
              },
              {
                // icon: <FaCheckCircle size={16} />,
                icon: "Cancelled",
                count: chequeCountApproved,
                href: "/erp-v2/cheque-request",
                label: "Cancelled",
              },
              // {
              //   // icon: <FaTimesCircle size={16} />,
              //   icon: "Pending",
              //   count: chequeCountCancelled,
              //   href: "/erp-v2/inventory",
              //   label: "Pending",
              // },
            ],
          },
          {
            title: "Quotation Summary",
            items: [
              {
                // icon: <FaListAlt size={16} />,
                icon: "Total",

                count: quotationCount,
                href: "/erp-v2/quotation",
                label: "Total",
              },
              {
                // icon: <FaClock size={16} />,
                icon: "This Day",

                count: quotationCountNow,
                href: "/erp-v2/quotation",
                label: "This Day",
              },
              {
                // icon: <FaRedo size={16} />,
                icon: "This Week",

                count: quotationCountThisWeek,
                href: "/erp-v2/quotation",
                label: "This Week",
              },
            ],
          },
          {
            title: "Purchase Orders",
            items: [
              {
                // icon: <FaListAlt size={16} />,
                icon: "Total",
                count: purchaseCount,
                href: "/erp-v2/purchase-order",
                label: "Total",
              },
              {
                // icon: <FaClock size={16} />,
                icon: "This Day",
                count: purchaseCountNow,
                href: "/erp-v2/purchase-order",
                label: "This Day",
              },
              {
                // icon: <FaRedo size={16} />,
                icon: "This Week",
                count: purchaseCountThisWeek,
                href: "/erp-v2/purchase-order",
                label: "This Week",
              },
            ],
          },
        ].map((section, index) => (
          <SectionGrid key={index} title={section.title}>
            <OneBoxStat items={section.items} />
          </SectionGrid>
        ))}
      </div>
    </div>
  );
}

// Section Grid wrapper, same as before
// const SectionGrid = ({
//   title,
//   children,
// }: {
//   title: string;
//   children: React.ReactNode;
// }) => (
//   <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
//     <h2 className="text-md font-semibold text-gray-800 dark:text-white mb-3 text-center">
//       {title}
//     </h2>
//     <div className="text-center">{children}</div>
//   </div>
// );
const SectionGrid = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
    <h2 className="text-md font-semibold text-gray-800 dark:text-white mb-3 text-center uppercase">
      {title}
    </h2>
    <div className="flex justify-center items-center flex-wrap gap-4">
      {children}
    </div>
  </div>
);

const OneBoxStat = ({
  items,
}: {
  items: {
    icon: React.ReactNode;
    count: number | string;
    href?: string;
    label?: string; // <-- added label for tooltip
  }[];
}) => (
  <div className="flex flex-wrap justify-start gap-4">
    {items.map((item, idx) => {
      const content = (
        <div className="group relative flex flex-col items-center min-w-[60px] hover:scale-105 transition-transform">
          {/* Tooltip */}
          {item.label && (
            <div className="absolute bottom-full mb-2 w-max max-w-[140px] text-xs text-white bg-gray-800 dark:bg-gray-700 rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              {item.label}
            </div>
          )}
          {/* Icon */}
          <div className="text-blue-500 dark:text-blue-400 text-base mb-1 ">
            {item.icon}
          </div>
          {/* Count */}
          <div className="text-sm font-semibold text-gray-900 dark:text-white">
            {item.count}
          </div>
        </div>
      );

      return item.href ? (
        <Link key={idx} href={item.href} className="cursor-pointer">
          {content}
        </Link>
      ) : (
        <div key={idx}>{content}</div>
      );
    })}
  </div>
);
