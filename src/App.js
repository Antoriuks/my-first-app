// src/App.js
import SkillList from './SkillList';
import Counter from './Counter';
import ContactForm from './ContactForm';  // Add this import
import TodoList from './TodoList'; // Add <TodoList /> to your App component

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
      <ContactForm />  {/* Add this line */}
      <TodoList />
    </div>
  );
}

export default App;