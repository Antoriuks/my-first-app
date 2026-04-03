// src/SkillList.js
import SkillCard from './SkillCard';

function SkillList() {
  const skills = [
    { name: "React", level: "Learning", emoji: "⚛️" },
    { name: "JavaScript", level: "Intermediate", emoji: "📜" },
    { name: "HTML/CSS", level: "Good", emoji: "🎨" },
    { name: "Node.js", level: "Starting Soon", emoji: "🚀" },
    { name: "MongoDB", level: "Starting Soon", emoji: "🍃" }
  ];

  return (
    <div style={{ 
      maxWidth: '800px', 
      margin: '20px auto',
      padding: '20px',
      border: '1px solid #ddd',
      borderRadius: '10px',
      fontFamily: 'sans-serif'
    }}>
      <h2>📚 Skills I'm Learning</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {skills.map((skill, index) => (
          <SkillCard 
            key={index}
            name={skill.name}
            level={skill.level}
            emoji={skill.emoji}
          />
        ))}
      </div>
    </div>
  );
}

export default SkillList;