const ListItem = ({ country }) => {
  return (
    <article className="overflow-hidden rounded-md bg-element shadow-md">
      {/* Country Flag */}
      <div className="h-48 center">
        {country.flag.url_png ? (
          <img
            src={country.flag?.url_png}
            alt={`Flag of ${country?.names?.official}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <p className="items-center">Flag not available</p>
        )}
      </div>

      {/* Country Information */}
      <div className="px-6 py-8">
        <h2 className="mb-4 text-lg font-extrabold text-primary">
          {country?.names?.official}
        </h2>

        <div className="space-y-2 text-sm text-primary">
          <p>
            <span className="font-semibold">Population:</span>{" "}
            {country?.population}
          </p>

          <p>
            <span className="font-semibold">Region: </span> {country?.region}
          </p>

          <p>
            <span className="font-semibold">Capital:</span>{" "}
            {country?.capitals[0]?.name}
          </p>
        </div>
      </div>
    </article>
  );
};

export default ListItem;
