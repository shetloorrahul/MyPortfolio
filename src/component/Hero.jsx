import React from 'react'
import { Link } from 'react-router-dom'
import HeroImage from '../assets/Rahul.jpg'

function Hero() {
  return (
    <div className='bg-black text-white text-center py-24 md:py-32' id='Hero'>
      <img
        src={HeroImage}
        alt="Rahul Shetloor" loading="eager"
        className='mx-auto mb-8 w-48 h-48 rounded-full object-cover
        transform transition-transform duration-300 hover:scale-105'
      />

      <h1 className='text-4xl font-bold'>
        Hello There, I'm{" "}
        <span className='text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>
          Rahul Shetloor
        </span>
        , Java Full-Stack Developer
      </h1>

      <p className='mt-4 text-lg text-gray-300'>
        I specialize in building scalable backend systems and modern web applications.
      </p>

      <div className='mt-8 space-x-4'>
        <Link
          to="/Contact"
          className='bg-gradient-to-r from-green-400 to-blue-500 text-white
          transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full inline-block'
        >
          Contact
        </Link>

        <Link
          to="/About"
          className='bg-gradient-to-r from-pink-500 to-yellow-500 text-white
          transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full inline-block'
        >
          More Info
        </Link>
      </div>
    </div>
  )
}

export default Hero
