import StudentCard from './StudentCard';

function StudentList({ students, sortBy = 'name' }) {
  if (students.length === 0) {
    return (
      <p style={{ textAlign: 'center', color: '#888', padding: '40px 0' }}>
        Студентов пока нет 😔
      </p>
    );
  }

  const sorted = [...students].sort((a, b) => {
    if (sortBy === 'age') return a.age - b.age;
    if (sortBy === 'gpa') return b.gpa - a.gpa;
    return a.name.localeCompare(b.name);
  });

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '16px',
      }}
    >
      {sorted.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}

export default StudentList;