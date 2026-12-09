import { useState } from "react";
import { IoChevronDownOutline, IoSearchOutline } from "react-icons/io5";

const SearchFilter = ({
  filter,
  onSetFilter,
  searchInput,
  onSetSearchInput,
}) => {
  const regions = ["AFRICA", "AMERICAS", "ASIA", "EUROPE", "OCEANIA"];
  const [filterOpen, setFilterOpen] = useState(false);

  const handleFilter = (region) => {
    setFilterOpen((prev) => !prev);
    onSetFilter(region.toLowerCase());
  };

  const handleChange = (e) => {
    const searchInput = e.target.value.trim().toLowerCase();
    if (searchInput !== "") onSetSearchInput(searchInput);
  };

  return (
    <section className="flex flex-col gap-10 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-20">
      {/* Search Input */}
      <div className="flex w-full items-center gap-4 rounded-md bg-element px-6 py-4 shadow-md md:max-w-[480px]">
        <IoSearchOutline size={20} className="shrink-0 text-input" />

        <input
          // value={searchInput}
          type="text"
          placeholder="Search for a country..."
          aria-label="Search for a country"
          className="w-full min-w-0 bg-transparent text-primary outline-none placeholder:text-input"
          onChange={handleChange}
        />
      </div>

      {/* Filter dropdown*/}
      <div className="relative w-full rounded-md bg-element  shadow-md md:w-52">
        <button
          type="button"
          className="flex w-full items-center justify-between px-6 py-4 text-primary cursor-pointer"
          onClick={() => setFilterOpen((prev) => !prev)}
        >
          <span>{filter ? filter.toUpperCase() : "Filter by region"}</span>

          <IoChevronDownOutline size={16} />
        </button>

        {filterOpen && (
          <ul className="absolute left-0 top-full z-10 mt-2 w-full rounded-md bg-element px-6 py-4 text-primary shadow-md">
            <li
              className="cursor-pointer py-1.5 hover:font-semibold"
              onClick={() => handleFilter("")}
            >
              ALL REGIONS
            </li>
            {regions.map((region) => (
              <li
                key={region}
                className="cursor-pointer py-1.5 hover:font-semibold"
                onClick={() => handleFilter(region)}
              >
                {region}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default SearchFilter;
