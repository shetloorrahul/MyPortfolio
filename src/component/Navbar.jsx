import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className='bg-black text-white '> 
     <div className='max-w-7xl mx-auto py-2 flex justify-between items-center px-4'>



        <div className='text-2xl font-bold hidden md:inline'>
          Rahul
        </div>

        <div className='space-x-6'>
            <Link to="/" className='hover:text-gray-400'>Home</Link>
            <Link to="/About" className='hover:text-gray-400'>About</Link>
            <Link to="/Services" className='hover:text-gray-400'>Services</Link>
            <Link to="/Projects" className='hover:text-gray-400'>Projects</Link>
            <Link to="/Contact" className='hover:text-gray-400'>Contact</Link>
        </div>

        {/* Resume Button */}
        <a
          href={`${import.meta.env.BASE_URL}RAHUL SHETLOOR.pdf`}
          download
          className='ml-4 bg-gradient-to-r from-green-400 to-blue-500 text-white
transform transition-transform duration-300 hover:scale-105
px-3 py-1 text-sm md:px-4 md:py-2 md:text-base rounded-full'

        >
          Resume
        </a>

      </div>
    </nav>
  )
}

export default Navbar
