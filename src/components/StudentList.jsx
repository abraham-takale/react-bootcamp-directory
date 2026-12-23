import StudentCard from "./StudentCard";

function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="empty">No students found.</p>;
  }

  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          avatar={student.avatar}
          email={student.email}
          course={student.course}
          studentId={student.id}
        />
      ))}
    </div>
  );
}

export default StudentList;
