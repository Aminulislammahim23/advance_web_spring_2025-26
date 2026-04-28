import { useEffect, useMemo, useState } from "react";
import "./App.css";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";

const defaultStudents = [
  { name: "Aminul Islam", id: "101", avatar: "https://i.pravatar.cc/150?img=1", gpa: 3.8, major: "CSE", credits: 90, courses: [{ courseName: "React", color: "blue" }, { courseName: "JavaScript", color: "green" }] },
  { name: "Nusrat Jahan", id: "102", avatar: "https://i.pravatar.cc/150?img=2", gpa: 3.7, major: "Software Engineering", credits: 85, courses: [{ courseName: "UI/UX", color: "purple" }, { courseName: "HTML CSS", color: "orange" }] },
  { name: "Rakib Hasan", id: "103", avatar: "https://i.pravatar.cc/150?img=3", gpa: 3.9, major: "Data Science", credits: 95, courses: [{ courseName: "Python", color: "green" }, { courseName: "AI", color: "blue" }] },
  { name: "Tania Akter", id: "104", avatar: "https://i.pravatar.cc/150?img=4", gpa: 3.6, major: "Cyber Security", credits: 80, courses: [{ courseName: "Networking", color: "purple" }, { courseName: "Security", color: "red" }] },
];

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(defaultStudents);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const displayedStudents = useMemo(() => {
    let result = students.filter((student) =>
      `${student.name} ${student.major}`.toLowerCase().includes(query.toLowerCase())
    );

    if (sortBy === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "gpa") result = [...result].sort((a, b) => b.gpa - a.gpa);

    return result;
  }, [students, query, sortBy]);

  useEffect(() => {
    document.title = `Dashboard — ${displayedStudents.length} Students`;
  }, [displayedStudents.length]);

  const handleFavoriteChange = (id, isFavorite) => {
    setFavorites((prev) => isFavorite ? [...prev, id] : prev.filter((favId) => favId !== id));
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div>Loading students...</div>;
  }

  return (
    <div className="app">
      <DashboardHeader title="Student Dashboard" tagline="Interactive dashboard using state and effects" favoriteCount={favorites.length} />
      <section className="overview">
        <StatBadge label="Displayed Students" value={displayedStudents.length} />
        <StatBadge label="Favorites" value={favorites.length} />
      </section>

      <div className="controls">
        <SearchBar query={query} onQueryChange={setQuery} />
        <SortControls sortBy={sortBy} onSortChange={setSortBy} />
      </div>

      <section className="student-grid">
        {displayedStudents.map((student) => (
          <StudentCard key={student.id} {...student} onFavoriteChange={handleFavoriteChange} />
        ))}
      </section>
    </div>
  );
}

export default App;
