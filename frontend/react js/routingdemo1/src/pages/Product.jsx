import React from 'react'
import { useParams } from 'react-router-dom'

const Product = () => {

    const { id } = useParams(); // Access the dynamic parameter



    return (
        <div>
            <h1>This is product Page</h1>
            <p>The id of the product is : {id}</p>
        </div>
    )
}

export default Product