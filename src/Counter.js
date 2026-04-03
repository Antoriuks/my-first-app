// src/Counter.js
import { useState } from 'react';

function Counter() {
  // useState returns [current value, function to update it]
  const [count, setCount] = useState(0);

  // Event handler functions
  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '20px auto',
      padding: '30px',
      textAlign: 'center',
      border: '1px solid #ddd',
      borderRadius: '10px',
      fontFamily: 'sans-serif'
    }}>
      <h2>Counter App</h2>
      <div style={{
        fontSize: '4rem',
        fontWeight: 'bold',
        margin: '20px',
        color: '#007bff'
      }}>
        {count}
      </div>
      <div>
        <button onClick={increment} style={{
          padding: '10px 20px',
          margin: '5px',
          fontSize: '1rem',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>
          ➕ Increment
        </button>
        
        <button onClick={decrement} style={{
          padding: '10px 20px',
          margin: '5px',
          fontSize: '1rem',
          backgroundColor: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>
          ➖ Decrement
        </button>
        
        <button onClick={reset} style={{
          padding: '10px 20px',
          margin: '5px',
          fontSize: '1rem',
          backgroundColor: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>
          🔄 Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;