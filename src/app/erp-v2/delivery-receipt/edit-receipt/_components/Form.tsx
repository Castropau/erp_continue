import { FastField } from "formik";
import React from "react";

interface Option {
  label: string;
  value: string | number;
}

interface FormFieldConfig {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  options?: Option[];
}

interface FormFieldProps {
  field: FormFieldConfig;
  isEditable: boolean;
}

const FormFieldComponent: React.FC<FormFieldProps> = ({
  field,
  isEditable,
}) => {
  // Using `key` that depends on `isEditable` forces remount when this changes
  const fieldKey = `${field.name}-${isEditable ? "editable" : "readonly"}`;

  return (
    <div>
      <label className="uppercase block mb-2 text-sm font-medium dark:text-white">
        {field.label}
      </label>

      {field.type === "select" ? (
        <FastField
          key={fieldKey}
          as="select"
          name={field.name}
          className={`${
            isEditable ? "" : "bg-gray-200 cursor-not-allowed"
          } bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm`}
          disabled={!isEditable}
        >
          <option value="">Select {field.label}</option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </FastField>
      ) : (
        <FastField
          key={fieldKey}
          type={field.type}
          name={field.name}
          placeholder={field.placeholder}
          className={`${
            isEditable ? "" : "bg-gray-200 cursor-not-allowed"
          } bg-gray-50 dark:bg-gray-dark dark:text-white text-center text-gray-900 border border-gray-300 rounded focus:ring-primary-600 focus:border-primary-600 block w-full p-[4px] text-sm`}
          disabled={!isEditable}
        />
      )}
    </div>
  );
};

export const FormField = React.memo(FormFieldComponent);
