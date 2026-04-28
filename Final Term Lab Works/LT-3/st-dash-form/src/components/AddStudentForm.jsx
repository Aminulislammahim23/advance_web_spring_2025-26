import { useEffect, useState } from "react";
import { useStudents } from "../context/StudentContext";

const initialForm = {
  name: "",
  id: "",
  major: "",
  gpa: "",
  courses: "",
};

function AddStudentForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const { addStudent, isUniqueId } = useStudents();

  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => setSuccess(false), 3000);
    return () => clearTimeout(timer);
  }, [success]);

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Full name is required.";
    if (!form.id.trim()) nextErrors.id = "Student ID is required.";
    else if (!/^\d+$/.test(form.id)) nextErrors.id = "Student ID must be numeric.";
    else if (!isUniqueId(form.id)) nextErrors.id = "Student ID must be unique.";

    if (!form.major.trim()) nextErrors.major = "Major is required.";

    const gpaNumber = Number(form.gpa);
    if (form.gpa === "") nextErrors.gpa = "GPA is required.";
    else if (Number.isNaN(gpaNumber) || gpaNumber < 0 || gpaNumber > 4) {
      nextErrors.gpa = "GPA must be between 0 and 4.0.";
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    addStudent({
      name: form.name,
      id: form.id,
      major: form.major,
      gpa: Number(form.gpa),
      credits: 0,
      avatar: `https://i.pravatar.cc/150?u=${form.id}`,
      courses: form.courses.split(",").map((course) => ({
        courseName: course.trim(),
        color: "blue",
      })).filter((course) => course.courseName),
    });

    setForm(initialForm);
    setSuccess(true);
  };

  return (
    <section className="form-card">
      <h2>Add New Student</h2>
      {success && <p className="success">Student added successfully!</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label>Student ID</label>
            <input name="id" value={form.id} onChange={handleChange} />
            {errors.id && <p className="error">{errors.id}</p>}
          </div>

          <div className="form-group">
            <label>Major</label>
            <input name="major" value={form.major} onChange={handleChange} />
            {errors.major && <p className="error">{errors.major}</p>}
          </div>

          <div className="form-group">
            <label>GPA</label>
            <input name="gpa" value={form.gpa} onChange={handleChange} />
            {errors.gpa && <p className="error">{errors.gpa}</p>}
          </div>

          <div className="form-group">
            <label>Courses</label>
            <input name="courses" placeholder="React, JavaScript" value={form.courses} onChange={handleChange} />
          </div>
        </div>

        <br />
        <button className="submit-btn" type="submit">Add Student</button>
      </form>
    </section>
  );
}

export default AddStudentForm;
