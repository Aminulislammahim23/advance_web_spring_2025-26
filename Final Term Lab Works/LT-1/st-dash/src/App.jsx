import "./App.css";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";

const students = [
  { name: "Aminul Islam", id: "101", avatar: "https://i.pravatar.cc/150?img=1", gpa: 3.8, major: "CSE", credits: 90, courses: [{ courseName: "React", color: "blue" }, { courseName: "JavaScript", color: "green" }] },
  { name: "Nusrat Jahan", id: "102", avatar: "https://i.pravatar.cc/150?img=2", gpa: 3.7, major: "Software Engineering", credits: 85, courses: [{ courseName: "UI/UX", color: "purple" }, { courseName: "HTML CSS", color: "orange" }] },
  { name: "Rakib Hasan", id: "103", avatar: "https://i.pravatar.cc/150?img=3", gpa: 3.9, major: "Data Science", credits: 95, courses: [{ courseName: "Python", color: "green" }, { courseName: "AI", color: "blue" }] },
  { name: "Tania Akter", id: "104", avatar: "https://i.pravatar.cc/150?img=4", gpa: 3.6, major: "Cyber Security", credits: 80, courses: [{ courseName: "Networking", color: "purple" }, { courseName: "Security", color: "red" }] },
];

function App() {
  return (
    <div className="app">
      <DashboardHeader title="Student Dashboard" tagline="Static UI using components, props and custom CSS" />
      <section className="overview">
        <StatBadge label="Total Students" value={students.length} />
        <StatBadge label="Average GPA" value="3.75" />
        <StatBadge label="Active Courses" value="8" />
      </section>
      <section className="student-grid">
        {students.map((student) => <StudentCard key={student.id} {...student} />)}
      </section>
    </div>
  );
}
export default App;
