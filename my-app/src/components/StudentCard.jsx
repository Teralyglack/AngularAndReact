import Badge from './Badge';
import SkillsList from './SkillsList';

function StudentCard({ student }) {
  const { name, age, course, city, gpa, skills } = student;

  function renderStars(rating) {
    const fullStars = Math.round(rating);
    const emptyStars = 5 - fullStars;
    return '⭐'.repeat(fullStars) + '☆'.repeat(emptyStars);
  }

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=667eea&color=fff&size=80`;
  const courseColor = course >= 3 ? '#28a745' : '#ffc107';

  return (
    <div
      style={{
        border: '1px solid #e0e0e0',
        borderRadius: '12px',
        padding: '20px',
        background: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      }}
    >
      {/* Аватар */}
      <img
        src={avatarUrl}
        alt={name}
        style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          marginBottom: 12,
        }}
      />

      {/* Шапка: имя + 🏆 + бейдж курса */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 12,
        }}
      >
        <h3 style={{ margin: 0, fontSize: '18px' }}>
          {name}
          {gpa >= 4.5 && (
            <span style={{ marginLeft: 6 }} title="Отличник">🏆</span>
          )}
        </h3>

        <Badge text={`${course} курс`} color={courseColor} />
      </div>

      {/* Основная информация */}
      <p style={{ margin: '6px 0', color: '#555' }}>
        <strong>Возраст:</strong> {age} лет
      </p>
      <p style={{ margin: '6px 0', color: '#555' }}>
        <strong>Город:</strong> {city}
      </p>
      <p style={{ margin: '6px 0', color: '#555' }}>
        <strong>Средний балл:</strong> {gpa} {renderStars(gpa)}
      </p>

      {/* Навыки через отдельный компонент */}
      <div style={{ marginTop: 12 }}>
        <strong style={{ fontSize: '14px' }}>Навыки:</strong>
        <SkillsList skills={skills} />
      </div>
    </div>
  );
}

export default StudentCard;