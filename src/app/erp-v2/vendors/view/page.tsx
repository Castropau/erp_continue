// import React, { useState } from "react";
// import View from "./[id]/View";
// import { CountryList } from "@/api/vendor/fetchCountry";

// function Page() {
//   const [values, setValues] = useState<CountryList | null>(null);

//   const setFieldValue = (field: string, value: string) => {
//     const selectedCountry = countryList.find((c) => c.code === value);
//     if (selectedCountry) {
//       setValues(selectedCountry);
//     }
//   };
"use client";
import React, { useState } from "react";
import View from "./[id]/View";
import { CountryList } from "@/api/vendor/fetchCountry";

function Page() {
  // const [values, setValues] = useState({ country: "" });
  const [values, setValues] = useState<CountryList | null>(null);

  const [countryList] = useState<CountryList[]>([]);
  // const [loading] = useState(true);

  // const setFieldValue = (field: string, value: string) => {
  //   setValues((prev) => ({ ...prev, [field]: value }));
  // };
  const setFieldValue = (value: string) => {
    const selectedCountry = countryList.find((c) => c.name === value);
    if (selectedCountry) {
      setValues(selectedCountry);
    }
  };
  return (
    <div className="p-4 sm:ml-64">
      {/* <View /> */}
      {values && (
        <View
          values={values}
          setFieldValue={setFieldValue}
          countryList={countryList}
        />
      )}
    </div>
  );
}

export default Page;
