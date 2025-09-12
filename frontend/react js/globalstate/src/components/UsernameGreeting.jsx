import React, { useContext } from 'react'
import { MyUserContext } from '../App';

const UsernameGreeting = () => {

    const { username } = useContext(MyUserContext);

    return (
        <div>
            <h1>username greeting component</h1>
            <p>username is {username}</p>
        </div>
    )
}

export default UsernameGreeting