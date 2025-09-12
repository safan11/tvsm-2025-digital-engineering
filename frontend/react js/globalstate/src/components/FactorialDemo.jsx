import React, { useState, useMemo } from 'react';

const FactorialDemo = () => {
    // State to store the input number
    const [number, setNumber] = useState(1);

    // State to store a dummy value to demonstrate re-rendering
    const [dummy, setDummy] = useState(0);

    // useMemo caches the result of factorial calculation
    const factorial = useMemo(() => {
        console.log("Calculating factorial...");
        let result = 1;
        for (let i = 1; i <= number; i++) {
            result *= i;
        }
        return result;
    }, [number]); // Only recalculate when 'number' changes

    return (
        <div style={{ padding: '20px' }}>
            <h2>useMemo Example - Factorial Calculator</h2>

            {/* Input for the number */}
            <input
                type="number"
                value={number}
                onChange={(e) => setNumber(parseInt(e.target.value) || 0)}
            />

            <p>Factorial of {number} is {factorial}</p>

            {/* Button to update dummy state to show unnecessary renders don't recalculate */}
            <button onClick={() => setDummy(dummy + 1)}>
                Re-render without changing number
            </button>
        </div>
    );
};

export default FactorialDemo;
