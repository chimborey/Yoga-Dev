import React from 'react'
import H1 from '../assets/h1.png'
const Hero = () => {
  return (
    <section className='hero w-full lg:h-screen overflow-hidden py-14'>
      <main className='mt-12 container flex flex-col justify-center items-center relative '>
            {/* hero-center */}
            <img src={H1} alt="" className='w-full h-48 md:h-[370px] lg:-[570px]'data-aos='zoom-in' data-aos-delay='300'/>
            <div className='absolute sm:text-4xl sm:bottom-32 md:text-[100px] md:top-52 font-hero'>
                  <h3 data-aos='zoom-in' data-aos-delay='600'>yoga dev</h3>
            </div>
            <p data-aos='fade-up' data-aos-delay='900' className='font-desc'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorum repellendus voluptatem similique tempore?</p>
            <div data-aos='fade-up' data-aos-delay='1200'>
                  <button className='btn'>book now</button>
            </div>
      </main>
    </section>
  )
}

export default Hero