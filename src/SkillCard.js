// src/SkillCard.js
function SkillCard({ name, level, emoji }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      margin: '10px',
      display: 'inline-block',
      minWidth: '150px',
      textAlign: 'center',
      backgroundColor: '#f9f9f9'
    }}>
      <span style={{ fontSize: '2rem' }}>{emoji}</span>
      <h3>{name}</h3>
      <p style={{ color: '#666', margin: '5px 0' }}>{level}</p>
    </div>
  );
}

export default SkillCard;