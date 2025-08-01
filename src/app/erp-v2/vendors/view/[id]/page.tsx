"use client";
import React, { useEffect, useState } from "react";
import View from "./View";
import { fetchCountryList, CountryList } from "@/api/vendor/fetchCountry";
import LoadingSpinner from "@/components/Loading/LoadingSpinner";

function Page() {
  const [countryList, setCountryList] = useState<CountryList[]>([]);
  const [values, setValues] = useState<CountryList | null>(null);
  const [loading, setLoading] = useState(true);

  // Simulate setFieldValue like Formik
  const setFieldValue = (value: string) => {
    const selectedCountry = countryList.find((c) => c.name === value);
    if (selectedCountry) {
      setValues(selectedCountry);
    }
  };

  useEffect(() => {
    const loadCountries = async () => {
      try {
        const data = await fetchCountryList();
        setCountryList(data);

        // Optionally pre-select the first country to show View immediately
        if (data.length > 0) {
          setValues(data[0]);
        }
      } catch (error) {
        console.error("Failed to fetch country list", error);
      } finally {
        setLoading(false);
      }
    };

    loadCountries();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="p-4">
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
