import React, { useMemo } from "react";
import { useFormikContext } from "formik";

interface TableRow {
  date: string;
  particulars: string;
  expenses: number;
  cashFromAccounting: number;
  balance: number;
  cash_from_accounting: number;
  vat_inclusive: boolean;
}

interface FormValues {
  tableRows: TableRow[];
}

const TotalsSummaryComponent = () => {
  const { values } = useFormikContext<FormValues>();

  const totals = useMemo(() => {
    return values.tableRows.reduce(
      (acc, row) => {
        const expenses = Number(row.expenses) || 0;
        const cash = Number(row.cashFromAccounting) || 0;
        const balance = expenses - cash;

        acc.totalExpenses += expenses;
        acc.totalCashFromAccounting += cash;
        acc.totalCashFromBalance += balance;

        return acc;
      },
      {
        totalExpenses: 0,
        totalCashFromAccounting: 0,
        totalCashFromBalance: 0,
      }
    );
  }, [values.tableRows]);

  return (
    <div className="flex justify-end gap-2 mt-2">
      <div>
        <div className="font-semibold dark:text-white">Total Expenses</div>
        <input
          type="number"
          value={totals.totalExpenses}
          readOnly
          className="bg-gray-200 dark:text-white p-2 rounded-md w-full dark:bg-gray-dark dark:border border-white"
        />
      </div>
      <div>
        <div className="font-semibold dark:text-white">
          Cash from Accounting
        </div>
        <input
          type="number"
          value={totals.totalCashFromAccounting}
          readOnly
          className="bg-gray-200 dark:text-white p-2 rounded-md w-full dark:bg-gray-dark dark:border border-white"
        />
      </div>
      <div>
        <div className="font-semibold dark:text-white">Cash from Balance</div>
        <input
          type="number"
          value={totals.totalCashFromBalance}
          readOnly
          className="bg-gray-200 dark:text-white p-2 rounded-md w-full dark:bg-gray-dark dark:border border-white"
        />
      </div>
    </div>
  );
};

// 👇 Wrap the entire component with React.memo
export const TotalsSummary = React.memo(TotalsSummaryComponent);
