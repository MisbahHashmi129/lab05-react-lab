import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div style={{ padding: '20px', marginTop: '20px', borderTop: '2px solid #eee' }}>
      <h3>Counter Component</h3>
      <p>Current Count: <strong>{count}</strong></p>
      <button onClick={() => setCount(count + 1)} style={{ marginRight: '10px', padding: '8px 15px' }}>
        Increment
      </button>
      <button onClick={() => setCount(count - 1)} style={{ marginRight: '10px', padding: '8px 15px' }}>
        Decrement
      </button>
      <button
        onClick={handleReset}
        style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px' }}
      >
        Reset
      </button>
    </div>
  );
}

export default Counter;
