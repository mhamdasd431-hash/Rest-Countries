import type { Country } from "./active";
import Details from "./details";

interface MainProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  search: string;
  onSearchChange: (value: string) => void;
  region: string;
  onRegionChange: (value: string) => void;
  countries: Country[];
  allCountries: Country[];
  selectedCountry: Country | null;
  onSelectCountry: (country: Country | null) => void;
  onSelectBorder: (alpha3Code: string) => void;
}

export default function Main({
  darkMode,
  onToggleDarkMode,
  search,
  onSearchChange,
  region,
  onRegionChange,
  countries = [],
  allCountries = [],
  selectedCountry,
  onSelectCountry,
  onSelectBorder,
}: MainProps) {
  const bgPage = darkMode
    ? "bg-[hsl(207,26%,17%)] text-[hsl(0,100%,100%)]"
    : "bg-[hsl(0,0%,99%)] text-[hsl(200,15%,8%)]";

  const bgElement = darkMode
    ? "bg-[hsl(209,23%,22%)] text-[hsl(0,100%,100%)]"
    : "bg-[hsl(0,100%,100%)] text-[hsl(200,15%,8%)]";

  return (
    <div className={`min-h-screen transition-colors duration-200 ${bgPage}`}>
      <header className={`shadow-sm ${bgElement}`}>
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-6 md:px-20">
          <h1
            onClick={() => onSelectCountry(null)}
            className="cursor-pointer text-sm font-extrabold md:text-2xl"
          >
            Where in the world?
          </h1>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="flex cursor-pointer items-center gap-2 text-xs font-semibold md:text-base"
          >
            <span>{darkMode ? "☀️" : "🌙"}</span>
            <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </nav>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-8 md:px-20 md:py-12">
        {selectedCountry ? (
          <Details
            country={selectedCountry}
            allCountries={allCountries}
            bgElement={bgElement}
            onBack={() => onSelectCountry(null)}
            onSelectBorder={onSelectBorder}
          />
        ) : (
          <>
            <section className="mb-8 flex flex-col gap-10 md:mb-12 md:flex-row md:items-center md:justify-between">
              <div className={`flex w-full items-center gap-4 rounded-md px-6 py-3.5 shadow-sm md:max-w-[480px] ${bgElement}`}>
                <span className="text-sm opacity-70">🔍</span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search for a country"
                  className={`w-full bg-transparent text-sm outline-none ${
                    darkMode
                      ? "text-[hsl(0,100%,100%)] placeholder:text-[hsl(0,100%,100%)]/70"
                      : "text-[hsl(200,15%,8%)] placeholder:text-[hsl(0,0%,50%)]"
                  }`}
                />
              </div>

              <select
                value={region}
                onChange={(e) => onRegionChange(e.target.value)}
                aria-label="Filter by Region"
                className={`w-52 cursor-pointer rounded-md px-5 py-3.5 text-sm shadow-sm outline-none ${bgElement}`}
              >
                <option value="">Filter by Region</option>
                <option value="Africa">Africa</option>
                <option value="Americas">Americas</option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Oceania">Oceania</option>
              </select>
            </section>

            <section className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16">
              {countries.map((country) => (
                <article
                  key={country.alpha3Code}
                  onClick={() => onSelectCountry(country)}
                  className={`cursor-pointer overflow-hidden rounded-md shadow-sm transition-transform hover:-translate-y-1 ${bgElement}`}
                >
                  <img
                    src={country.flags.svg || country.flags.png}
                    alt={`${country.name} flag`}
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-6 pb-10">
                    <h2 className="mb-4 text-lg font-extrabold">{country.name}</h2>
                    <p className="text-sm font-light"><span className="font-semibold">Population: </span>{country.population.toLocaleString()}</p>
                    <p className="mt-1 text-sm font-light"><span className="font-semibold">Region: </span>{country.region}</p>
                    <p className="mt-1 text-sm font-light"><span className="font-semibold">Capital: </span>{country.capital || "N/A"}</p>
                  </div>
                </article>
              ))}
            </section>
          </>
        )}
      </main>
    </div>
  );
}