import React from 'react'
import HeroImage from '../assets/Rahul.jpg'

function About() {
  return (
    <div className='bg-black text-white py-20 ' id='About'>
      <div className='container mx-auto px-8 md:px-16 lg:px-24'>
        <h2 className='text-4xl font-bold text-center mb-12'>About Me</h2>
        <div className='flex flex-col md:flex-row items-center md:space-x-12'>
            <img src={HeroImage} alt="Rahul Shetloor"  className='w-72 h-80 rounded object-cover mb-8 md:mb-0'/>
              <div className='flex-1'>
                <p className='text-lg mb-8 leading-relaxed text-gray-300'>
                  I’m a passionate Java Full Stack Developer with strong knowledge in building
                  scalable backend systems and modern web applications. I work with technologies
                  like Java, Spring Boot, REST APIs, React, and Oracle to deliver clean,
                  efficient, and maintainable solutions. I enjoy solving real-world problems
                  and continuously improving my skills.</p>
                </div>
        </div>
      </div>
    </div>
  )
}

export default About
