import React, { createContext, useState } from 'react'
import UsernameDisplay from './components/UsernameDisplay';
import UsernameGreeting from './components/UsernameGreeting';
import FactorialDemo from './components/FactorialDemo';



export const MyUserContext = createContext();

const App = () => {

  // Global username state
  const [username, setUsername] = useState('JohnDoe');



  return (

    <>
    // Provide username to all child components
      <MyUserContext.Provider value={{ username, setUsername }}>
        <div className="container mt-4">
          <h2>useContext Example </h2>
          <UsernameDisplay />
          <UsernameGreeting />

        </div>
      </MyUserContext.Provider>
     
      <FactorialDemo />

    </>
  )
}

export default App