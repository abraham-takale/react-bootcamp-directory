import StudentList from "./components/StudentList";

function App() {
  const [students] = useState(initialStudents);

  return (
    <div className="app">
      <Header />
      <StudentList students={students} />
    </div>
  );
}

export default StudentList;
