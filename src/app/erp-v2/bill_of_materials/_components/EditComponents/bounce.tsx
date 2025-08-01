// import { useRef, useCallback, useEffect } from "react";

// import { useRef } from "react";

// export function useDebouncedCallback<T extends (...args: any[]) => void>(
//   callback: T,
//   delay: number
// ): (...args: Parameters<T>) => void {
//   const timeoutRef = useRef<NodeJS.Timeout | null>(null);
//   const callbackRef = useRef(callback);

//   // Keep the latest callback reference
//   useEffect(() => {
//     callbackRef.current = callback;
//   }, [callback]);

//   const debounced = useCallback(
//     (...args: Parameters<T>) => {
//       if (timeoutRef.current) {
//         clearTimeout(timeoutRef.current);
//       }

//       timeoutRef.current = setTimeout(() => {
//         callbackRef.current(...args); // Always call the latest callback
//       }, delay);
//     },
//     [delay]
//   );

//   return debounced;
// }
// bounce.ts
// bounce.ts
// import { useRef } from "react";

// export function useDebouncedCallback<T extends (...args: any[]) => void>(
//   callback: T,
//   delay: number
// ) {
//   const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

//   return (...args: Parameters<T>) => {
//     // if (timeout.current) clearTimeout(timeout.current);
//     // timeout.current = setTimeout(() => callback(...args), delay);
//   };
// }
// import { useRef } from "react";

// export function useDebouncedCallback<T extends (...args: any[]) => void>(
//   callback: T,
//   delay: number
// ) {
//   const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

//   return (...args: Parameters<T>) => {
//     // if (timeout.current) clearTimeout(timeout.current);
//     // timeout.current = setTimeout(() => callback(...args), delay);
//   };
// }
// export function useDebouncedCallback<
//   T extends (...args: Parameters<T>) => void
// >(callback: T, delay: number) {
//   const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

//   return (...args: Parameters<T>): void => {
//     // if (timeout.current !== null) {
//     //   clearTimeout(timeout.current);
//     // }
//     // timeout.current = setTimeout(() => {
//     //   callback(...args);
//     // }, delay);
//   };
// }
