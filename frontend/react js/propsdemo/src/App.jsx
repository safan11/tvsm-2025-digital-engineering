import React from 'react'
import Course from './components/Course'
import Book from './components/Book'
import MeetingRoom from './components/MeetingRoom'
import User from './components/User'
import Greet from './components/Greet'

const App = () => {
  return (
    <div>
      <h1>App Component</h1>
      <Course name="React JS" duration="30" />
      <Course name="Node JS" duration="22" />
      <Course name="Mongo DB" duration="45" />
      <Course name="Express JS" duration="25" />

      <Book name="JavaScript" author="xyz" />
      <Book name="React JS" author="abc" />

      <MeetingRoom />

      <hr></hr>
      <p>This is props with only children</p>

      <MeetingRoom>
        <h3>meeting room should be prebooking</h3>
        <p>use guest wifi </p>
      </MeetingRoom>

      <hr></hr>
      <p>This is props with children </p>

      <MeetingRoom capacity="20" screen="yes">
        <h3>meeting room should be prebooking</h3>
        <p>use guest wifi </p>
      </MeetingRoom>

      <User userobj={{ id: 1, name: 'sachin', dept: 'hr' }}
        hobbies={["cricket", "singing", "reading"]}
        isavailable={true}
        onClick={() => alert('you have clicked')}

      />


      <Greet />
      <Greet msg="hello"/>

    </div>
  )
}

export default App