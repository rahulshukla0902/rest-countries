import { useNavigate, useParams } from "react-router-dom";

const DetailsPage = ({ countries }) => {
  const { code } = useParams();
  console.log(code);
  console.log(countries);
  const navigate = useNavigate();

  const selectedCountry = countries.find(
    (country) => country.codes.alpha_3 === code,
  );

  const handleNavigate = (borderCountry, e) => {
    navigate(`/country/${borderCountry}`);
  };

  const handleBackButton = () => {
    navigate(-1);
  };

  return (
    <>
      <div className="px-10 py-10">
        <button
          onClick={handleBackButton}
          className="px-5 py-1 rounded-lg shadow-md mb-20 cursor-pointer"
        >
          <span className="font-extrabold text-2xl">←</span>Back
        </button>
        <div className="flex gap-10 justify-between">
          <div>
            {selectedCountry?.flag?.url_png ? (
              <img
                className="h-[50vh] object-cover"
                src={selectedCountry.flag.url_png}
              />
            ) : (
              <span className="text-gray-500 flex items-center justify-center py-20">
                Image not available
              </span>
            )}
          </div>
          <div className="flex flex-col justify-evenly">
            <div className="text-lg font-bold">
              {selectedCountry.names.official}
            </div>
            <div className="flex gap-10 justify-between text-sm">
              <div>
                <div>
                  <label>Native Name: </label>
                  <label>{selectedCountry.names.common}</label>
                </div>
                <div>
                  <label>Population: </label>
                  <label>
                    {selectedCountry.population.toLocaleString("en")}
                  </label>
                </div>
                <div>
                  <label>Region: </label>
                  <label>{selectedCountry.region}</label>
                </div>
                <div>
                  <label>Sub Region: </label>
                  <label>{selectedCountry.subregion}</label>
                </div>
                <div>
                  <label>Capital: </label>
                  <label>{selectedCountry.capitals[0].name}</label>
                </div>
              </div>
              <div>
                <div>
                  <label>Top-Level Domain: </label>
                  <label>{selectedCountry.tlds[0]}</label>
                </div>
                <div>
                  <label>Currencies: </label>
                  <label>
                    {selectedCountry.currencies.map((currency, index) =>
                      index === selectedCountry.currencies.length - 1 ? (
                        <label key={index}>{currency?.name}</label>
                      ) : (
                        <label key={index}>{currency?.name}, </label>
                      ),
                    )}
                  </label>
                </div>
                <div>
                  <label>Languages: </label>
                  <label>
                    {selectedCountry.languages.map((language, index) =>
                      index === selectedCountry.languages.length - 1 ? (
                        <label key={index}>{language.name}</label>
                      ) : (
                        <label key={index}>{language.name}, </label>
                      ),
                    )}
                  </label>
                </div>
              </div>
            </div>
            <div className="flex gap-2 text-sm">
              <label>Border Countries: </label>
              <div>
                {selectedCountry.borders.map((borderCountry, index) => (
                  <button
                    key={index}
                    value={borderCountry}
                    className="px-3 py-1 shadow-md m-1 border border-gray-200 rounded-sm cursor-pointer"
                    onClick={() => handleNavigate(borderCountry)}
                  >
                    {borderCountry}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailsPage;
