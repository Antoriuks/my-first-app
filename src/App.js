// src/App.js
import SkillList from './SkillList';
import Counter from './Counter';  // Add this import

function Profile() {
  return (
    <div style={{ 
      maxWidth: '300px', 
      margin: '50px auto 20px', 
      textAlign: 'center',
      fontFamily: 'sans-serif'
    }}>
      <h1>👩‍💻 My Freelance Journey Starts Here</h1>
      <p>Name: antoriuks</p>
      <p>Goal: React + Backend Freelancer</p>
      <p>Started: March 2026</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Profile />
      <SkillList />
      <Counter />  {/* Add this line */}
    </div>
  );
}

export default App;