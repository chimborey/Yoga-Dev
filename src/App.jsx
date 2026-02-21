import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Header from './Page/Header'
import Home from './Page/Home'
import Footer from './Page/Footer'
import About from './Page/About'
import Classes from './Page/Classes'
import Teacher from './Page/Teacher'
import Prices from './Page/Prices'
import Faq from './Page/Faq'
const App = () => {
  // AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      once: false
    })
  }, [])
  return (
    <BrowserRouter>
    <Header />
      <Routes>
        <Route path='/' element ={<Home />}></Route>
        <Route path='/about' element ={<About />}></Route>
        <Route path='/classes' element ={<Classes />}></Route>
        <Route path='/teacher' element ={<Teacher />}></Route>
        <Route path='/prices' element ={<Prices />}></Route>
        <Route path='/faq' element ={<Faq />}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App