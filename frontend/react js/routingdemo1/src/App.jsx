import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Aboutus from './pages/Aboutus'
import Contactus from './pages/Contactus'
import Navbar from './components/Navbar'


const App = () => {
  return (
    <div>
      <Navbar />
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/contactus" element={<Contactus />} />
      </Routes>

    </div>
  )
}

export default App