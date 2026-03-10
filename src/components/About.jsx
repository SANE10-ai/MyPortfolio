import React from 'react'
import {motion} from 'framer-motion'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0,  y:50 }}
      whileInView={{opacity:1, y:0 }}
      transition={{duration: 0.6, ease: 'easeOut'}}
      viewport={{once: true}}
      id='about'
      className='py-20 bg-dark-200 '
    

    >

      <div className='container mx-0 px-6'>

        {/* Heading */}

        <h2 className='text-3xl font-bold text-center mb-4 '>About
          <span className='text-purple-500'>Me</span>
        </h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Get to know more about my journey and passion!</p>


        {/* Content */}

        <div className='flex flex-col md:flex-row items-center gap-12'>

          {/* image */}

          <div className='md:w-1/2 rounded-2xl overflow-hidden '>

            <motion.img
            initial={{ opacity: 0,  y:50 }}
            whileInView={{opacity:1, y:0 }}
            transition={{duration: 0.9, ease: 'easeOut'}}
            viewport={{once: false, amount: 0.2}}
            className='w-full h-auto object-cover'
             src={assets.profileImg} alt="" />

          </div>

          {/* text */}
          <motion.div
          initial={{ opacity: 0,  y:50 }}
          whileInView={{opacity:1, y:0 }}
          transition={{duration: 0.9, ease: 'easeOut'}}
          viewport={{once: false, amount: 0.2}}
          
          className='md:w-1/2'>

            <div className='rounded-2xl p-8'>

              <h3 className='text-2xl font-semibold mb-6'>
                My Journey
              </h3>
              <p className='text-gray-300 mb-6'>
                I am a passionate developer with a keen interest in creating innovative solutions. With a background in computer science and years of experience in the industry, I have developed a strong foundation in both frontend and backend technologies.</p>
              <p className='text-gray-300 mb-12'>
                  I thrive on challenges and am always eager to learn new technologies and improve my skills. My journey in the tech world has been filled with exciting projects, collaborations, and continuous growth. I am committed to delivering high-quality work and making a positive impact through technology.
              </p>

              {/*cards */}

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

                {
                  about.Info.map((data, index) => (
                    <div key={index} className='bg-dark-300 p-6 rounded-2xl transition-transform duration-300 hover:-translate-y-2 cursor-pointer'>

                      <div className='text-purple text-4xl mb-4'>

                        <data.icon />

                      </div>

                      <h3 className='text-xl font-semibold mb-3'>{data.title} </h3>
                      <p className='text-gray-400'>{data.description} </p>

                    
                    </div>
                  ))
                }

              </div>

            </div>

          </motion.div>

        </div>

      </div>

  
      
    </motion.div>
  )
}

export default About
