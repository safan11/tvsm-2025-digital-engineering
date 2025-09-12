import React from 'react';

const Employee = () => {

    // Save the name to localStorage
    const saveName = () => {
        const name = document.getElementById('nameInput').value;
        localStorage.setItem('name1', name);
        alert('Name saved!');
    };

    // Load the name from localStorage
    const loadName = () => {
        const name = localStorage.getItem('name1');
        if (name) {
            alert('Stored name is: ' + name);
        } else {
            alert('No name found in localStorage');
        }
    };

    // Remove the name from localStorage
    const removeName = () => {
        localStorage.removeItem('name1');
        alert('Name removed from localStorage');
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Local Storage Example</h2>
            <input type="text" id="nameInput" placeholder="Enter name" />

            <div style={{ marginTop: '10px' }}>
              
                <button onClick={saveName}>Save Name</button>
                <button onClick={loadName} style={{ marginLeft: '10px' }}>Load Name</button>
                <button onClick={removeName} style={{ marginLeft: '10px' }}>Remove Name</button>
            </div>
        </div>
    );
};

export default Employee;
