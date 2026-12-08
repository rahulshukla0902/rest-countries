import ListItem from "../components/ListItem";
import SearchFilter from "../components/SearchFilter";
import List from "../components/List";

const HomePage = ({ countries, filter, onSetFilter, onSetSearchInput }) => {
  return (
    <>
      <div>
        <SearchFilter
          filter={filter}
          onSetFilter={onSetFilter}
          onSetSearchInput={onSetSearchInput}
        />
        <List countries={countries} />
      </div>
    </>
  );
};

export default HomePage;
