import type { Country } from "./active";

interface DetailsProps {
  country: Country;
  allCountries: Country[];
  bgElement: string;
  onBack: () => void;
  onSelectBorder: (alpha3Code: string) => void;
}

export default function Details({
  country,
  allCountries,
  bgElement,
  onBack,
  onSelectBorder,
}: DetailsProps) {
  const getBorderName = (code: string) =>
    allCountries.find((c) => c.alpha3Code === code)?.name || code;

  return (
    <section>
      <button
        type="button"
        onClick={onBack}
        className={`mb-12 flex cursor-pointer items-center gap-2 rounded-md px-7 py-2 text-sm shadow-md ${bgElement}`}
      >
        <span>←</span>
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-24">
        <img
          src={country.flags.svg || country.flags.png}
          alt={`${country.name} flag`}
          className="max-h-[400px] w-full rounded-md object-cover shadow-sm"
        />

        <div>
          <h2 className="mb-6 text-2xl font-extrabold md:text-3xl">
            {country.name}
          </h2>

          <div className="mb-10 grid grid-cols-1 gap-8 text-sm md:grid-cols-2">
            <div className="space-y-2">
              <p><span className="font-semibold">Native Name: </span>{country.nativeName || "N/A"}</p>
              <p><span className="font-semibold">Population: </span>{country.population.toLocaleString()}</p>
              <p><span className="font-semibold">Region: </span>{country.region}</p>
              <p><span className="font-semibold">Sub Region: </span>{country.subregion || "N/A"}</p>
              <p><span className="font-semibold">Capital: </span>{country.capital || "N/A"}</p>
            </div>

            <div className="space-y-2">
              <p><span className="font-semibold">Top Level Domain: </span>{country.topLevelDomain?.join(", ") || "N/A"}</p>
              <p><span className="font-semibold">Currencies: </span>{country.currencies?.map((c) => c.name).join(", ") || "N/A"}</p>
              <p><span className="font-semibold">Languages: </span>{country.languages?.map((l) => l.name).join(", ") || "N/A"}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <span className="shrink-0 text-sm font-semibold">Border Countries:</span>
            <div className="flex flex-wrap gap-2">
              {country.borders?.length ? (
                country.borders.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onSelectBorder(code)}
                    className={`cursor-pointer rounded-sm px-5 py-1.5 text-xs shadow-sm ${bgElement}`}
                  >
                    {getBorderName(code)}
                  </button>
                ))
              ) : (
                <span className="text-sm opacity-75">None</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}