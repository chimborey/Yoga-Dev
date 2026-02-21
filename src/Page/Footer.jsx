import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaFacebook } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { LuInstagram } from "react-icons/lu";

const Footer = () => {
  // active nav
  const [isActiveNav, setIsActiveNav] = useState("home")
  return (
    <section className='w-full py-14 overflow-hidden' data-aos='zoom-in' data-aos-delay='350'>
      <main className='mt-12 container'>
        {/* footer */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
          {/* footer-header */}
          {/* grid01 */}
          <div className='flex flex-col text-start'>
            <Link to={'/'} className='font-title' data-aos='fade-up' data-aos-delay='300'>cofe dev</Link>
            <p className='font-desc' data-aos='fade-up' data-aos-delay='600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim natus fugit quo accusamus pariatur dolor vero soluta sint neque ex velit, blanditiis quia praesentium saepe reiciendis consequatur quis provident reprehenderit iure in repellendus delectus qui et quasi.</p>
          </div>
          {/* grid01 */}
          <div className='flex flex-col text-center'>
            <h3 to={'/'} className='font-title' data-aos='fade-up' data-aos-delay='300'>links</h3>
            <div>
              <div className='flex flex-col items-center gap-2'>
                <Link to={'/'} className='font-text' onClick={() => setIsActiveNav('home')}>{isActiveNav === 'home' ? <hr /> : <></>}home</Link>
                <Link to={'/about'} className='font-text' onClick={() => setIsActiveNav('about')}>{isActiveNav === 'about' ? <hr /> : <></>}about</Link>
                <Link to={'/classes'} className='font-text' onClick={() => setIsActiveNav('classes')}>{isActiveNav === 'classes' ? <hr /> : <></>}classes</Link>
                <Link to={'/prices'} className='font-text' onClick={() => setIsActiveNav('prices')}>{isActiveNav === 'prices' ? <hr /> : <></>}prices</Link>
                <Link to={'/teacher'} className='font-text' onClick={() => setIsActiveNav('teacher')}>{isActiveNav === 'teacher' ? <hr /> : <></>}teacher</Link>
                <Link to={'/faq'} className='font-text' onClick={() => setIsActiveNav('faq')}>{isActiveNav === 'faq' ? <hr /> : <></>}faq</Link>
              </div>
            </div>
          </div>
          {/* grid02 */}
          <div className='flex flex-col text-center md:text-start sm:text-center'>
            <h3 to={'/'} className='font-title' data-aos='fade-up' data-aos-delay='300'>description</h3>
            <div className='flex flex-col py-3 md:items-start sm:text-center space-y-2' data-aos='fade-up' data-aos-delay='600'>
              <h3 className='span-group'>yoga dev</h3>
              <h3 className='span-group'>about us</h3>
              <h3 className='span-group'>our expert teachers</h3>
              <h3 className='span-group'>how we conduct our classes</h3>
              <h3 className='span-group'>our expert teachers</h3>
              <h3 className='span-group'>FAQs</h3>
            </div>
          </div>
          {/* grid04 */}
          <div className='flex flex-col items-center' data-aos='fade-up' data-aos-delay='300'>
            <h3 to={'/'} className='font-title'>follow us</h3>
            <div className='flex flex-col text-center items-center space-y-3 mt-5 cursor-pointer' data-aos='fade-up' data-aos-delay='600'>
              <FaFacebook className='text-white rounded-full w-7 h-7' />
              <BsTwitterX className='text-white rounded-full w-7 h-7' />
              <LuInstagram className='text-white rounded-full w-7 h-7' />
            </div>
          </div>
        </div>
        {/* footer-footer */}
        <div className='text-center mx-auto mt-7 mb-7' data-aos='fade-up' data-aos-delay='300'>
          <span className='text-sm text-white'>@copyright cofe_dev by <span className='text-yellow-300'>technology-developer</span> | All rights reserved</span>
        </div>
      </main>
    </section>
  )
}

export default Footer