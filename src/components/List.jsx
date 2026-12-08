import ListItem from "./ListItem";

const List = ({ countries }) => {
  return (
    <section className="grid grid-cols-1 gap-10 px-12 pb-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:px-20">
      {countries.map((country) => (
        <ListItem key={country.uuid} country={country} />
      ))}
    </section>
  );
};

export default List;
