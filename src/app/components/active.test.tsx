import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import Active from "./active";

jest.mock("../data.json", () => ({
  __esModule: true,
  default: [
    {
      name: "Germany",
      nativeName: "Deutschland",
      population: 81770900,
      region: "Europe",
      subregion: "Western Europe",
      capital: "Berlin",
      topLevelDomain: [".de"],
      currencies: [{ code: "EUR", name: "Euro", symbol: "€" }],
      languages: [{ name: "German" }],
      borders: ["FRA"],
      flags: { svg: "https://flagcdn.com/de.svg", png: "https://flagcdn.com/de.png" },
      alpha3Code: "DEU",
    },
    {
      name: "France",
      nativeName: "France",
      population: 66710000,
      region: "Europe",
      subregion: "Western Europe",
      capital: "Paris",
      topLevelDomain: [".fr"],
      currencies: [{ code: "EUR", name: "Euro", symbol: "€" }],
      languages: [{ name: "French" }],
      borders: ["DEU"],
      flags: { svg: "https://flagcdn.com/fr.svg", png: "https://flagcdn.com/fr.png" },
      alpha3Code: "FRA",
    },
    {
      name: "Japan",
      nativeName: "日本",
      population: 126960000,
      region: "Asia",
      subregion: "Eastern Asia",
      capital: "Tokyo",
      topLevelDomain: [".jp"],
      currencies: [{ code: "JPY", name: "Japanese yen", symbol: "¥" }],
      languages: [{ name: "Japanese" }],
      borders: [],
      flags: { svg: "https://flagcdn.com/jp.svg", png: "https://flagcdn.com/jp.png" },
      alpha3Code: "JPN",
    },
  ],
}));

describe("Active & Main Countries App", () => {
  it("loads and renders countries", async () => {
    render(<Active />);
    expect(await screen.findByText("Germany")).toBeInTheDocument();
    expect(screen.getByText("Japan")).toBeInTheDocument();
  });

  it("toggles between Dark Mode and Light Mode", async () => {
    render(<Active />);
    const toggleBtn = await screen.findByRole("button", { name: /Dark Mode/i });
    fireEvent.click(toggleBtn);
    expect(screen.getByRole("button", { name: /Light Mode/i })).toBeInTheDocument();
  });

  it("filters countries by search input", async () => {
    render(<Active />);
    await screen.findByText("Germany");

    const searchInput = screen.getByPlaceholderText("Search for a country");
    fireEvent.change(searchInput, { target: { value: "jap" } });

    expect(screen.getByText("Japan")).toBeInTheDocument();
    expect(screen.queryByText("Germany")).not.toBeInTheDocument();
  });

  it("filters countries by region", async () => {
    render(<Active />);
    await screen.findByText("Germany");

    const select = screen.getByLabelText("Filter by Region");
    fireEvent.change(select, { target: { value: "Asia" } });

    expect(screen.getByText("Japan")).toBeInTheDocument();
    expect(screen.queryByText("Germany")).not.toBeInTheDocument();
  });

  it("opens country details on click and returns on Back", async () => {
    render(<Active />);
    const germanyCard = await screen.findByText("Germany");
    fireEvent.click(germanyCard);

    expect(await screen.findByText("Deutschland")).toBeInTheDocument();
    expect(screen.getByText("Border Countries:")).toBeInTheDocument();

    // الضغط على دولة حدودية (France)
    fireEvent.click(screen.getByRole("button", { name: "France" }));
    expect(await screen.findByText("Paris")).toBeInTheDocument();

    // العودة للقائمة الرئيسية
    fireEvent.click(screen.getByRole("button", { name: /Back/i }));
    await waitFor(() => {
      expect(screen.getByPlaceholderText("Search for a country")).toBeInTheDocument();
    });
  });
});