import React from 'react'
import '../index.css';

const Section = () => {

    let msg = "welcome to section component";
    let username = "admin";


    return (
        <div className='bg'>
            <p>{msg}</p>
            <p>{username}</p>
            <p>{1 + 2}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint, iste?</p>
        </div>
    )
}

export default Section