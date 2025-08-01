// import { useEffect, useState } from "react";
// import { CheckCircleIcon, Spinner } from "@heroicons/react/24/outline";

// const SuccessNotification = ({ trigger }: { trigger: boolean }) => {
//   const [isVisible, setIsVisible] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     if (trigger) {
//       setIsLoading(true);
//       setIsVisible(true);

//       // Simulate loading delay
//       const loadingTimeout = setTimeout(() => {
//         setIsLoading(false);

//         // Auto-hide after 2.5s
//         const hideTimeout = setTimeout(() => {
//           setIsVisible(false);
//         }, 2500);

//         return () => clearTimeout(hideTimeout);
//       }, 1000); // simulate loading

//       return () => clearTimeout(loadingTimeout);
//     }
//   }, [trigger]);

//   if (!isVisible) return null;

//   return (
//     <div
//       className={`fixed top-5 right-5 z-50 transition-opacity duration-300 ${
//         isVisible ? "opacity-100" : "opacity-0"
//       } bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded flex items-center space-x-2 shadow-lg`}
//     >
//       {isLoading ? (
//         <svg
//           className="animate-spin h-5 w-5 text-green-600"
//           xmlns="http://www.w3.org/2000/svg"
//           fill="none"
//           viewBox="0 0 24 24"
//         >
//           <circle
//             className="opacity-25"
//             cx="12"
//             cy="12"
//             r="10"
//             stroke="currentColor"
//             strokeWidth="4"
//           />
//           <path
//             className="opacity-75"
//             fill="currentColor"
//             d="M4 12a8 8 0 018-8v8H4z"
//           />
//         </svg>
//       ) : (
//         <CheckCircleIcon className="h-5 w-5 text-green-600" />
//       )}
//       <span>{isLoading ? "Updating..." : "Updated successfully!"}</span>
//     </div>
//   );
// };
