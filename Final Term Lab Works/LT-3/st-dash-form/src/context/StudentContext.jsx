import { createContext, useContext, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";

const defaultStudents = [
  { name: "Aminul Islam", id: "101", avatar: "https://i.pravatar.cc/150?img=1", gpa: 3.8, major: "CSE", credits: 90, courses: [{ courseName: "React", color: "blue" }, { courseName: "JavaScript", color: "green" }] },
  { name: "Nusrat Jahan", id: "102", avatar: "https://i.pravatar.cc/150?img=2", gpa: 3.7, major: "Software Engineering", credits: 85, courses: [{ courseName: "UI/UX", color: "purple" }, { courseName: "HTML CSS", color: "orange" }] },
  { name: "Rakib Hasan", id: "103", avatar: "https://i.pravatar.cc/150?img=3", gpa: 3.9, major: "Data Science", credits: 95, courses: [{ courseName: "Python", color: "green" }, { courseName: "AI", color: "blue" }] },
  { name: "Tania Akter", id: "104", avatar: "https://i.pravatar.cc/150?img=4", gpa: 3.6, major: "Cyber Security", credits: 80, courses: [{ courseName: "Networking", color: "purple" }, { courseName: "Security", color: "red" }] },
];

const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : defaultStudents;
  });
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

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

  const toggleFavorite = (id) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]);
  };

  const addStudent = (student) => {
    setStudents((prev) => [...prev, student]);
  };

  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
  };

  const isUniqueId = (id) => !students.some((student) => student.id === id);

  return (
    <StudentContext.Provider value={{
      students, displayedStudents, query, setQuery, sortBy, setSortBy,
      favorites, toggleFavorite, addStudent, removeStudent, isUniqueId
    }}>
      {children}
    </StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useStudents = () => useContext(StudentContext);
