import "./App.css";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import AddStudentForm from "./components/AddStudentForm";
import { useStudents } from "./context/StudentContext";

function App() {
  const { displayedStudents, favorites } = useStudents();

  return (
    <div className="app">
      <DashboardHeader title="Student Dashboard" tagline="Context API, form validation and localStorage persistence" />

      <section className="overview">
        <StatBadge label="Displayed Students" value={displayedStudents.length} />
        <StatBadge label="Favorites" value={favorites.length} />
      </section>

      <AddStudentForm />

      <div className="controls">
        <SearchBar />
        <SortControls />
      </div>

      <section className="student-grid">
        {displayedStudents.length > 0 ? (
          displayedStudents.map((student) => <StudentCard key={student.id} {...student} />)
        ) : (
          <p className="empty">No students found.</p>
        )}
      </section>
    </div>
  );
}

export default App;
