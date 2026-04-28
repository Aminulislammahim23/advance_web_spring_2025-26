import PropTypes from 'prop-types';
import StatBadge from './StatBadge';
import CourseTag from './CourseTag';

function StudentCard({ name, id, avatar, gpa, major, credits, courses }) {
  return (
    <div className="student-card">
      <img className="avatar" src={avatar} alt={`${name} avatar`} />
      <div className="student-info">
        <h3>{name}</h3>
        <p className="student-id">{id}</p>
        <p className="major">{major}</p>
        <div className="badges">
          <StatBadge label="GPA" value={gpa} />
          <StatBadge label="Credits" value={credits} />
        </div>
        <div className="courses">
          {courses.map((c, idx) => (
            <CourseTag key={idx} courseName={c.courseName} color={c.color} />
          ))}
        </div>
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseName: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    })
  ).isRequired,
};
 
export default StudentCard;