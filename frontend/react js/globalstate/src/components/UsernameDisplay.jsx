import React from 'react'
import { useContext } from 'react';
import { MyUserContext } from '../App';


const UsernameDisplay = () => {

    const { username } = useContext(MyUserContext);


    return (
        <div>
            <h1>Username Display Component</h1>
            <p>username is {username}</p>
        </div>
    )
}

export default UsernameDisplay