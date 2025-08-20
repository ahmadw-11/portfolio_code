"use client";
import React from 'react'
import Image from 'next/image'
import { TypeAnimation } from 'react-type-animation';

   
const HeroSection = () => {
  return (
    <section>
        <div className='grid grid-cols-1 sm:grid-cols-12'>
            <div className='col-span-7 place-self-center text-centre sm:text-left'>
                <h1 className=" text-white mb-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold">
                    <span className='text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-blue-500'>Hello, I am {" "}</span>
                    <br></br>
                      <TypeAnimation
      sequence={[
        'Ahmad!',
        1000, 
        'a Web Developer!',
        1000
      ]}
      wrapper="span"
      speed={50}
      repeat={Infinity}
    /></h1>
                    <p className='text-[#ADB7BE] text-base sm:text-lg mb-6 lg:text-xl'>
                         I am a CS graduate with passion for building apps!
                    </p>
                    <div>
                        <button className='px-6 py-4 w-full sm:w-fit rounded-full mr-4 bg-gradient-to-br from-red-500 via-blue-500 hover:bg-slate-200 text-white border-gray-100'><b>Hire me!</b></button> 
                        <button className='px-1 py-1 w-full sm:w-fit rounded-full  bg-gradient-to-br from-yellow-500 via-blue-500 hover:bg-slate-200 text-white mt-3'> <b>
                            <span className='block bg-[#121212] hover:bg-slate-800 rounded-full px-5 py-2'>Download CV!</span>
                            </b></button>
                    </div>
            </div>
        <div className='col-span-5 place-self-centre mt-4 lg:mt-0'>
            <div className='rounded-full bg-gradient-to-br from-[#000000] via-black-500 w-[250px] h-[250px]  lg:w-[400px] h-[400px] relative'>
                <Image 
                src="/images/portfolio.png"
                alt='here image'
                className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"
                width={280}
                height={280}
                />
            </div>
        </div>
    </div>
    </section>
  )
}

export default HeroSection