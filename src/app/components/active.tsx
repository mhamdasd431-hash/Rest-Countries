"use client";

import { useEffect, useState } from "react";
import Main from "./main";

export interface Country {
  name: string;
  nativeName?: string;
  population: number;
  region: string;
  subregion?: string;
  capital?: string;
  topLevelDomain?: string[];
  currencies?: { code: string; name: string; symbol: string }[];
  languages?: { name: string; nativeName?: string }[];
  borders?: string[];
  flags: {
    svg: string;
    png: string;
  };
  alpha3Code: string;
}

export default function Active() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState<string>("");
  const [region, setRegion] = useState<string>("");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const data = await import("../data.json");
        const list = Array.isArray(data.default) ? data.default : data;
        setCountries(list as Country[]);
      } catch (error) {
        console.error("Failed to load countries:", error);
      }
    };

    fetchCountries();
  }, []);

  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesRegion = region ? country.region === region : true;
    return matchesSearch && matchesRegion;
  });

  const handleSelectBorder = (alpha3Code: string) => {
    const found = countries.find((c) => c.alpha3Code === alpha3Code);
    if (found) setSelectedCountry(found);
  };

  return (
    <Main
      darkMode={darkMode}
      onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      search={search}
      onSearchChange={setSearch}
      region={region}
      onRegionChange={setRegion}
      countries={filteredCountries}
      allCountries={countries}
      selectedCountry={selectedCountry}
      onSelectCountry={setSelectedCountry}
      onSelectBorder={handleSelectBorder}
    />
  );
}