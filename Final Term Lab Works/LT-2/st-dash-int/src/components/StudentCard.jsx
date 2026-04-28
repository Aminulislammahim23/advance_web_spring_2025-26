import { useState } from "react";
import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

function StudentCard({ name, id, avatar, gpa, major, credits, courses, onFavoriteChange }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = () => {
    const nextValue = !isFavorite;
    setIsFavorite(nextValue);
    onFavoriteChange(id, nextValue);
  };

  return (
    <div className="student-card">
      <img src={avatar} alt={name} className="avatar" />
      <h2>{name}</h2>
      <p className="student-id">ID: {id}</p>
      <p className="major">{major}</p>

      <button className={`favorite-btn ${isFavorite ? "active" : ""}`} onClick={toggleFavorite}>
        {isFavorite ? "★ Favorite" : "☆ Add Favorite"}
      </button>

      <div className="stats">
        <StatBadge label="GPA" value={gpa} />
        <StatBadge label="Credits" value={credits} />
      </div>

      <div className="course-list">
        {courses.map((course) => (
          <CourseTag key={course.courseName} courseName={course.courseName} color={course.color} />
        ))}
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.array.isRequired,
  onFavoriteChange: PropTypes.func.isRequired,
};

export default StudentCard;
