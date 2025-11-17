import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {

  return (
    <nav>
        <NavLink to ='/'>Home</NavLink> ||
        <NavLink to ='/continent/Europe'>Europe</NavLink> ||
        <NavLink to ='/continent/Asia'>Asia</NavLink> ||
        <NavLink to ='/continent/Africa'>Africa</NavLink> 
    </nav>
  )
}

export default Navbar