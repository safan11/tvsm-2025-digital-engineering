import React from 'react'

const Greet = ({ msg = "welcome all" }) => {
    return (
        <div>Greet msg = {msg}</div>
    )
}

export default Greet