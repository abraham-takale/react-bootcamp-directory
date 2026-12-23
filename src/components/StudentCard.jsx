function StudentCard({ name, avatar, email, course, studentId }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} className="avatar" />
      <h2>{name}</h2>
      <p>{course}</p>
      <p>{email}</p>
      <p>ID: {studentId}</p>
    </div>
  );
}

export default StudentCard;
