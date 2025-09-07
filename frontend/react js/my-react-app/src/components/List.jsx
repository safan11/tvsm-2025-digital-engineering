import React from 'react'

const List = () => {

    const users = ["sachin", "anil", "bob"];




    return (
        <div>
            <h1>Display User</h1>

            {
                users.length > 0 ? (
                    <ul>
                        {
                            users.map((user, index) => (
                                <li key={index}>  {user}  </li>
                            ))
                        }
                    </ul>
                ) : (
                    <p>No users found</p>
                )
            }

        </div>
    )
}

export default List