import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Aboutus from './pages/Aboutus'
import Contactus from './pages/Contactus'
import Navbar from './components/Navbar'
import Header from './components/Header'
import Footer from './components/Footer'
import Product from './pages/Product'
import NotFound from './pages/NotFound'
import Employee from './components/Employee'


const App = () => {
  return (
    <div>

      <Header />
      <Navbar />


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/contactus" element={<Contactus />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Employee />

      <Footer />
    </div>
  )
}

export default App