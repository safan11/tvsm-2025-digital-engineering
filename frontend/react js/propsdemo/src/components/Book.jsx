import React from 'react'

const Book = (props) => {
    return (
        <div>
            <h2>Book Component</h2>
            <p>your book is {props.name} </p>
            <p>your author is {props.author} </p>

        </div>
    )
}

export default Book