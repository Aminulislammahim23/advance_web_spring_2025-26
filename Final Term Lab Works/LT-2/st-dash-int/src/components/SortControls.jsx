import PropTypes from 'prop-types';

function SortControls({ sortBy, onSortChange }) {
    return (
    <div className="sort-controls">
      <button className={sortBy === "default" ? "active" : ""} onClick={() => onSortChange("default")}>Default</button>
      <button className={sortBy === "name" ? "active" : ""} onClick={() => onSortChange("name")}>Name A-Z</button>
      <button className={sortBy === "gpa" ? "active" : ""} onClick={() => onSortChange("gpa")}>GPA High-Low</button>
    </div>
    );
}

SortControls.propTypes = {
    sortBy: PropTypes.string.isRequired,
    onSortChange: PropTypes.func.isRequired,
};

export default SortControls;