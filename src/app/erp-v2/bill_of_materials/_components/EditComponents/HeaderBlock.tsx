// import React, { useState, useEffect } from "react";

// interface HeaderBlockProps {
//   header: Header;
//   headerIndex: number;
//   updateNewHeaderTitle1: (headerIndex: number, newTitle: string) => void;
//   updateNewHeaderRow1: (
//     headerIndex: number,
//     rowIndex: number,
//     field: keyof DeviceRow,
//     newValue: string
//   ) => void;
//   addRowToNewHeader1: (headerIndex: number) => void;
//   removeRowFromNewHeader1: (headerIndex: number, rowIndex: number) => void;
//   cancelNewHeader1: (headerIndex: number) => void;
//   useDebouncedCallback: typeof import("./bounce").useDebouncedCallback;
// }

// const HeaderBlock: React.FC<HeaderBlockProps> = ({
//   header,
//   headerIndex,
//   updateNewHeaderTitle1,
//   updateNewHeaderRow1,
//   addRowToNewHeader1,
//   removeRowFromNewHeader1,
//   cancelNewHeader1,
//   useDebouncedCallback,
// }) => {
//   const [localTitle, setLocalTitle] = useState(header.title);

//   useEffect(() => {
//     setLocalTitle(header.title);
//   }, [header.title]);

//   const debouncedUpdateHeaderTitle = useDebouncedCallback(
//     (headerIndex: number, value: string) => {
//       updateNewHeaderTitle1(headerIndex, value);
//     },
//     300
//   );

//   const onTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setLocalTitle(e.target.value);
//     debouncedUpdateHeaderTitle(headerIndex, e.target.value);
//   };

//   return (
//     <div className="border p-4 mt-4 rounded bg-white">
//       <div className="flex justify-between mb-2">
//         <button
//           type="button"
//           onClick={() => addRowToNewHeader1(headerIndex)}
//           className="btn text-[10px]"
//         >
//           Add Row
//         </button>
//         <input
//           type="text"
//           value={localTitle}
//           onChange={onTitleChange}
//           placeholder="Header Title"
//           className="input w-60 text-center"
//         />
//         <button
//           type="button"
//           onClick={() => cancelNewHeader1(headerIndex)}
//           className="btn text-[10px]"
//         >
//           Remove Header
//         </button>
//       </div>

//       <List
//         height={Math.min(400, header.rows.length * 60)}
//         itemCount={header.rows.length}
//         itemSize={60}
//         width="100%"
//         overscanCount={5}
//       >
//         {({ index, style }) => (
//           <HeaderTable
//             index={index}
//             style={style}
//             rows={header.rows}
//             headerIndex={headerIndex}
//             updateRow={updateNewHeaderRow1}
//             removeRow={removeRowFromNewHeader1}
//           />
//         )}
//       </List>
//     </div>
//   );
// };

// export default HeaderBlock;
