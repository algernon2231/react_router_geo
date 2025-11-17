import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/pages/Navbar'
 
import CountryList from './components/pages/CountryList'
import Home from './components/pages/Home'
import CountryDetail from './components/pages/CountryDetail'
import NotFound from './components/pages/NotFound'
import Welcome from './components/pages/Welcome'




const App = () => {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path ='/' element = {<Home/>} />
         <Route path = '/continent/:continentName' element = {<CountryList/>}>
              <Route index element = {<Welcome/>} />
              <Route path = ':countryName'  element = { <CountryDetail/>} />
         </Route>
         <Route path ='*' element = {<NotFound />} />
      </Routes>
    </>
  )
}

export default App