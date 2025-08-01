import { useFormikContext } from "formik";
import { useMemo } from "react";
interface FormValues {
  project: string;
  project_name: string;
  date: string;
  date_requested: string | Date;
  remitted_by: string;
  received_by: string;
  liquidation_particulars: TableRow[];
  task_notes: TaskNote[];
}
interface TableRow {
  date: string;
  particulars: string;
  expenses: number;
  cashFromAccounting: number;
  balance: number;
  vatIncluded: boolean;
  item: string;
}

interface SubItem {
  order: number;
  description: string;
}

interface TaskNote {
  order: number;
  description: string;
  items: SubItem[];
}
export const useTotalCash = () => {
  const { values } = useFormikContext<FormValues>();
  return useMemo(() => {
    return values.liquidation_particulars.reduce(
      (sum, row) => sum + Number(row.cashFromAccounting || 0),
      0
    );
  }, [values.liquidation_particulars]);
};
