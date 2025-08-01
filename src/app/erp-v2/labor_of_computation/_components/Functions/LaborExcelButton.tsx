import React from "react";
import { exportLaborToExcel } from "./ExportExcel";
// Assume LaborData is fetched/available in your component
// interface MappedRowItem {
//   item: string;
//   ratio: string | number;
//   unit: string;
//   quantity: number;
//   manpower: number;
//   no_of_days: number;
//   labor_cost: number;
//   per_unit_cost: number;
// }

// interface MappedHeaders {
//   sub_header: string;
//   items: MappedRowItem[];
// }
// Shared item interface
interface LaborItem {
  manpower: number;
  no_of_days: number;
  total: string;
  per_unit_cost: number;
  order: number;
  item: string;
  ratio: string;
  unit: string;
  quantity: number;
  labor_cost: number;
}

// Shared sub-header block interface
interface SubHeaderBlock {
  sub_header: string;
  items: LaborItem[];
  items_sub_total?: string; // optional if not always present
}

// Roughing section
interface Roughing {
  header: string;
  items: LaborItem[];
  sub_headers: SubHeaderBlock[];
  items_sub_total: string;
  sub_headers_total: string;
  total: string;
}

// Wiring section
interface WiringIns {
  header: string;
  items: LaborItem[];
  sub_headers: SubHeaderBlock[];
  item_sub_total: string;
  sub_headers_total: string;
}

// Device Installation section
interface DeviceInstall {
  header: string;
  items: LaborItem[];
  sub_headers: SubHeaderBlock[];
  sub_headers_total: string;
}

// Configuration section
interface ConfigurationInstall {
  id: number;
  header: string;
  items: LaborItem[];
  sub_headers: SubHeaderBlock[];
  sub_headers_total: string;
}

// Testing & Commissioning section
interface TestingInstall {
  id: number;
  header: string;
  items: LaborItem[];
  sub_headers: SubHeaderBlock[];
  sub_headers_total: string;
}

// Main Labor Data
export interface LaborDataType {
  project_name: string;
  project_duration: string;
  system: string;
  lc_no: string;
  bom: string;
  date_created: string;

  roughing_ins: Roughing[];
  wiring_ins: WiringIns[];
  device_installations: DeviceInstall[];
  configurations: ConfigurationInstall[];
  testing_and_commissionings: TestingInstall[];
}

// Props for the Excel export button
export interface LaborExcelButtonProps {
  data?: LaborDataType;
  isLoading?: boolean;
}

export const LaborExcelButton: React.FC<LaborExcelButtonProps> = ({
  data,
  isLoading,
}) => {
  return (
    <button
      className="btn bg-green-600 hover:bg-green-700 text-white font-semibold uppercase"
      onClick={() => data && exportLaborToExcel(data)}
      disabled={!data || isLoading}
      title={!data ? "Loading..." : "Export to Excel"}
    >
      Export to Excel
    </button>
  );
};
