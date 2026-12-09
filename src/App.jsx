import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import DetailsPage from "./pages/DetailsPage";
import { useEffect, useState, useContext, createContext } from "react";
const API_KEY = import.meta.env.VITE_API_KEY;
import ThemeContext from "./context/ThemeContext";

const App = () => {
  const [countries, setCountries] = useState([]);
  const [filter, setFilter] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [theme, setTheme] = useState("light");

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark");
  }, [theme]);

  const filteredCountries = countries.filter((country) => {
    const matchedRegion =
      filter === "" || country.region.toLowerCase() === filter;

    const matchedSearchInput = country.names.official
      .toLowerCase()
      .includes(searchInput.toLowerCase());

    return matchedRegion && matchedSearchInput;
  });

  useEffect(() => {
    const offsets = [0, 100, 200];
    const fetchCountries = async () => {
      try {
        const responses = await Promise.all(
          offsets.map((offset) =>
            fetch(
              `https://api.restcountries.com/countries/v5?limit=100&offset=${offset}`,
              {
                headers: {
                  Authorization: `Bearer ${API_KEY}`,
                },
              },
            ).then((res) => res.json()),
          ),
        );

        // map returns arrays inside one array which is flattened afterwards
        const allCountries = responses.flatMap((res) => res.data.objects);
        setCountries(allCountries);
        localStorage.setItem("countries", JSON.stringify(allCountries));
      } catch (error) {
        console.error("Failed to fetch countries:", error);
      }
    };

    const savedCountries = localStorage.getItem("countries");
    if (savedCountries) {
      setCountries(JSON.parse(savedCountries));
    } else {
      fetchCountries();
    }
  }, []);

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route
          index
          element={
            <HomePage
              countries={filteredCountries}
              filter={filter}
              onSetFilter={setFilter}
              onSetSearchInput={setSearchInput}
            />
          }
        ></Route>
        <Route
          path="/country/:code"
          element={<DetailsPage countries={countries} />}
        ></Route>
      </Route>,
    ),
  );

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      <RouterProvider router={router} />
    </ThemeContext>
  );
};

export default App;
