import { useContext } from "react";
import { IoMoonOutline } from "react-icons/io5";
import ThemeContext from "../context/ThemeContext";

const Header = ({ mode }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const handleTheme = () => {
    toggleTheme();
  };

  return (
    <header className="bg-element shadow-sm">
      <div className="max-w-[1440px] mx-auto px-6 py-6 md:px-20">
        <div className="flex items-center justify-between">
          <h1 className="text-base md:text-2xl font-extrabold">
            Where in the world?
          </h1>

          <button
            className="flex items-center gap-2 font-semibold cursor-pointer"
            onClick={handleTheme}
          >
            <IoMoonOutline size={18} />
            <span>{theme === "light" ? "Dark Mode" : "Light Mode"}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
