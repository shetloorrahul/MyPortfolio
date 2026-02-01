import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className='bg-black text-white px-8 md:px-16 lg:px-24'> 
      <div className='container py-2 flex justify-center md:justify-between items-center'>
        <div className='text-2xl font-bold hidden md:inline'>Rahul</div>
        <div className='space-x-6 '>
            <Link to='' className='hover:text-gray-400'>Home</Link>
            <Link to='/About' className='hover:text-gray-400'>About</Link>
            <Link to='/Services' className='hover:text-gray-400'>Services</Link>
            <Link to='/Projects' className='hover:text-gray-400'>Projects</Link>
            <Link to='/Contact' className='hover:text-gray-400'>Contact</Link>
        </div>
        <button className='bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline
        transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full download'>
            <a  href="/RAHUL SHETLOOR.pdf" download
                className="bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline
                          transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full">Resume</a>
        </button>
        
      </div>
    </nav>
  )
}

export default Navbar
