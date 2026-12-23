import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";

const initialStudents = [
  {
    id: "BC006",
    name: "Abraham takale",
    email: "abrahamtakale11@gmail.com",
    course: "full satck developer",
    avatar: "https://i.pravatar.cc/150?img=2",
  },
  {
    id: "BC001",
    name: "Abdi Tolosa",
    email: "abdi@example.com",
    course: "Frontend Development",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: "BC002",
    name: "Chaltu Bekele",
    email: "chaltu@example.com",
    course: "Backend Development",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    id: "BC003",
    name: "Hana Tesfaye",
    email: "hana@example.com",
    course: "UI/UX Design",
    avatar: "https://i.pravatar.cc/150?img=21",
  },
  {
    id: "BC004",
    name: "Dawit Alemu",
    email: "dawit@example.com",
    course: "Full Stack Development",
    avatar: "https://i.pravatar.cc/150?img=18",
  },
];

function App() {
  const [students] = useState(initialStudents);
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query),
  );

  return (
    <div className="app">
      <Header />
      <SearchBar search={search} onSearchChange={setSearch} />
      <StudentList students={filteredStudents} />
    </div>
  );
}

export default App;
