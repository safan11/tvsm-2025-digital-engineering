import React from 'react'
import { useEffect, useState } from 'react';

const App = () => {

  const [count, setCount] = useState(0);

  console.log('Render Phase'); // Runs every time the component renders

  useEffect(() => {

    console.log('useEffect -> Component Mounted or Updated');

    return () => {
      console.log('Cleanup -> Before next effect or unmount');
    };


  }
    , [count]);


  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase Count</button>
    </div>

  )
}

export default App