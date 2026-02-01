import React from 'react'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import About from './component/About'
import Services from './component/Services'
import Projects from './component/Projects'
import Contact from './component/Contact'
import Footer from './component/Footer'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div>
      <Navbar/>
     
      <Routes>
      <Route path='/' element={<Hero />}/>
           <Route path='About' element={<About />}/>
           <Route path='Services' element={<Services />}/>
           <Route path='Projects' element={<Projects />}/>

           <Route path='Contact' element={<Contact />}/>
        </Routes>
      <Footer/>
    </div>
  )
}

export default App
