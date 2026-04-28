import PropTypes from 'prop-types';

function CourseTag({ courseName, color }) {
    return (
        <span className={`course-tag ${color}`}>{courseName}</span>
    );
}

CourseTag.propTypes = {
    courseName: PropTypes.string.isRequired,
    color: PropTypes.string
};

export default CourseTag;