import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='nav'>
        <h2>Kangkan</h2>
        <div>
            <Link to='/'>Home</Link>
            <Link to='/contact'>Contact</Link>
            <Link to='/education'>Education</Link>
            <Link to='/skills'>Skills</Link>
            <Link to='/weather'>Weather</Link>
        </div>
    </div>
  )
}

export default Navbar