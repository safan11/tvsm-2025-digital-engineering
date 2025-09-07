import { Button } from 'bootstrap'
import React from 'react'

const User = ({ userobj, hobbies, isavailable, onClick }) => {
    return (
        <div>
            <p>user id {userobj.id}</p>
            <p>user name {userobj.name}</p>
            <p>user dept {userobj.dept}</p>


            {hobbies.map((item, index) => (
                <li key={index}> {item} </li>
            ))}

            <p>checking availability {isavailable}</p>

            {isavailable ? <p>available</p> : <p>not available</p>}

            <button onClick={() => alert('you have clicked button 1')}> Button 1</button>
           
            <button onClick={onClick}>Button 2</button>

        </div>
    )
}

export default User