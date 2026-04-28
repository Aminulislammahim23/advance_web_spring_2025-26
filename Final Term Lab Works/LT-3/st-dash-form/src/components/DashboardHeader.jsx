import PropTypes from "prop-types";
import { useStudents } from "../context/StudentContext";
import { useTheme } from "../context/ThemeContext";

function DashboardHeader({ title, tagline }) {
  const { favorites } = useStudents();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="dashboard-header">
      <div>
        <h1>{title}</h1>
        <p>{tagline}</p>
      </div>

      <div className="header-actions">
        <nav className="navbar">
          <a href="#">Home</a>
          <a href="#">Students</a>
          <a href="#">Favorites: {favorites.length}</a>
        </nav>
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
};

export default DashboardHeader;
