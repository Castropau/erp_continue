import React, { useState } from "react";
// import { useDebouncedCallback } from "./bounce";

interface HeaderTitleInputProps {
  value: string;
  onChange: (value: string) => void;
}

const HeaderTitleInput: React.FC<HeaderTitleInputProps> = React.memo(
  ({ value }) => {
    const [localValue, setLocalValue] = useState(value);

    // Sync local state if value changes externally
    // useEffect(() => {
    //   setLocalValue(value);
    // }, [value]);

    // const debouncedOnChange = useDebouncedCallback((val: string) => {
    //   onChange(val);
    // }, 300);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setLocalValue(e.target.value);
      //   debouncedOnChange(e.target.value);
    };

    return (
      <input
        type="text"
        value={localValue}
        onChange={handleChange}
        placeholder="Header Title"
        className="input w-60 text-center"
      />
    );
  }
);
HeaderTitleInput.displayName = "HeaderTitleInput";

export default HeaderTitleInput;
