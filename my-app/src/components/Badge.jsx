function Badge({ text, color = '#4338ca' }) {
  return (
    <span
      style={{
        background: color,
        color: 'white',
        padding: '3px 10px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 'bold',
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </span>
  );
}

export default Badge;