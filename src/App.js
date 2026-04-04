// src/App.js
import SkillList from './SkillList';
import Counter from './Counter';
import ContactForm from './ContactForm';
import TodoList from './TodoList';
import Weather from './Weather';  // Add this import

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
      <Counter />
      <ContactForm />
      <TodoList />
      <Weather />  {/* Add this line */}
    </div>
  );
}

export default App;