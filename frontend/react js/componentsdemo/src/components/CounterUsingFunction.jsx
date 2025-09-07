import React, { useState } from "react";

function CounterUsingFunction() {

    // using useState hook to manage state in a functional component
    // useState returns an array → [stateValue, setStateFunction]
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>Count: {count}</h2> {/* state is just a variable */}
            <button onClick={() => setCount(count + 1)}>+1</button>
        </div>
    );
}
