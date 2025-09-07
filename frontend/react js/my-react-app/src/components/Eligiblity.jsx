import React from 'react'

const Eligiblity = () => {

    let age = 10;


    return (
        <div>
            <h1>Eligiblity</h1>
            {age >= 18 ? <h2>you are eligible for voting</h2> : <h2>you are not eligible for voting</h2>}

            {age >= 18 && <h2>you are eligible for voting</h2>}

            {age < 18 || <h2>you are eligible for voting ...</h2>}


            {age > 18 ? (<div><h1>eligible</h1><p>you can vote</p></div>) : (<div><h1>not eligible</h1><p>you can not vote</p></div>)}

        </div>
    )
}

export default Eligiblity