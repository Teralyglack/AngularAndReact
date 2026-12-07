function SkillsList({ skills }) {
  if (skills.length === 0) {
    return <span style={{ color: '#888', fontSize: '13px' }}>Нет навыков</span>;
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 6 }}>
      {skills.map((skill) => (
        <span
          key={skill}
          style={{
            background: '#eef2ff',
            color: '#4338ca',
            padding: '4px 10px',
            borderRadius: '6px',
            fontSize: '12px',
          }}
        >
          {skill}
        </span>
      ))}
    </div>
  );
}

export default SkillsList;