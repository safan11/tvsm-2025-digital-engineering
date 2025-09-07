import React from 'react'
import Header from './components/Header'
import Section from './components/Section'
import Footer from './components/Footer'
import Counter from './components/Counter'
import Eligiblity from './components/Eligiblity'
import List from './components/List'
import VehicleList from './components/VehicleList'


const App = () => {
  return (
    <div>
      <Header />
      <Counter />
      <Section />
      <Eligiblity />
      <List />

      <VehicleList />

      <Footer />

    </div>
  )
}

export default App