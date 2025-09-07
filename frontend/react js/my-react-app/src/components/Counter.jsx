import { useState } from "react"
import React from 'react'
const Counter = () => {

    const [count, setCount] = useState(0);

    function disp() {
        alert('you have clicked me');
    }

    function increment() {
        setCount(count + 1);
    }

    function decrement() {
        setCount(count - 1);
    }

    function reset() {
        setCount(0);
    }


    return (
        <div>
            <h1>Counter</h1>
            <button onClick={disp}>Click Me</button>
            <p>The valeu of count is {count}</p>

            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset} >Reset</button>
        </div>
    )
}

export default Counter