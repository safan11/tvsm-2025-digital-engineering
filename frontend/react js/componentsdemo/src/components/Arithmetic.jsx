import React, { useState } from 'react'

const Arithmetic = () => {

    // Arithmetic component logic will go here
    //create a use state
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [result, setResult] = useState(0);

    //set the value of num1 and num2 from form inputs
    const handleNum1Change = (e) => {
        setNum1(Number(e.target.value));
    }

    const handleNum2Change = (e) => {
        setNum2(Number(e.target.value));
    }

    //create functions for add, subtract, multiply, divide
    const handleAdd = () => {
        setResult(num1 + num2);
    }
    const handleSubtract = () => {
        setResult(num1 - num2);
    }
    const handleMultiply = () => {
        setResult(num1 * num2);

    }

    const handleDivide = () => {
        if (num2 !== 0) {
            setResult(num1 / num2);
        }
        else {
            alert("Cannot divide by zero");
        }

    }





    return (
        <div>
            <h2>Arithmetic Operations</h2>
            <input type="number" value={num1} onChange={handleNum1Change} />
            <input type="number" value={num2} onChange={handleNum2Change} />

            <div>
                <button onClick={handleAdd}>Add</button>
                <button onClick={handleSubtract}>Subtract</button>
                <button onClick={handleMultiply}>Multiply</button>
                <button onClick={handleDivide}>Divide</button>
            </div>
            <h3>Result: {result}</h3>



        </div>
    )
}

export default Arithmetic