import React from 'react'

const Course = ({ name, duration }) => {
    return (
        <div>
            <h2>Course Component</h2>
            <p>your course is {name} </p>
            <p>your duration is {duration} </p>
        </div>
    )
}

export default Course