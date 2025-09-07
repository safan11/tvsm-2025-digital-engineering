import React from 'react'

const MeetingRoom = ({ capacity, screen, children }) => {
    return (
        <div className='bg-primary text-white p-3 m-3'>
            <h1>Meeting Room Component</h1>
            {children}
            <p>capacity is {capacity} </p>
            <p>screen is {screen} </p>
        </div>
    )
}

export default MeetingRoom