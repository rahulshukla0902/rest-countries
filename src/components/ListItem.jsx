import { useNavigate } from "react-router-dom";

const ListItem = ({ country }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/country/${country.codes.alpha_3}`);
  };

  return (
    <article
      className="overflow-hidden rounded-md bg-element shadow-md cursor-pointer"
      onClick={handleNavigate}
    >
      {/* Country Flag */}
      <div className="h-48">
        {country.flag.url_png ? (
          <img
            src={country.flag?.url_png}
            alt={`Flag of ${country?.names?.official}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="flex justify-center items-center py-20">
            Flag not available
          </span>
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
