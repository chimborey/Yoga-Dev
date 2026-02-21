import React, { useEffect, useState } from 'react'
import { CiMenuFries } from "react-icons/ci";
import { MdOutlineCloseFullscreen } from "react-icons/md";
import { Link } from 'react-router-dom';
const Navbar = () => {
      // scroolled
      const [isScrolled, setIsScrolled] = useState(false)
      useEffect(() => {
            const handleScroll = () => {
                  setIsScrolled(window.screenY > 50)
            }
            window.addEventListener('scroll', handleScroll);
            return () => {
                  window.removeEventListener('scroll', handleScroll)
            }
      }, [])
      // click menu
      const [isOpenClickMenu, setIsOpenClickMenu] = useState(false)
      // active nav
      const [isActiveNav, setIsActiveNav] = useState("home")
      return (
            <section className={` w-full top-0 left-0 z-50 fixed shadow-md backdrop-blur-md shadow-gray-400 border-b-2 ${isScrolled ? '' : ''}`}>
                  <nav className='flex justify-between items-center container h-14' data-aos='fade-down' data-aos-delay='300'>
                        {/* menu */}
                        <div className='py-14 hidden md:block '>
                              <div className='flex justify-between items-center gap-4 lg:gap-9'>
                                    <Link to={'/'} className='font-text' onClick={() => setIsActiveNav('home')}>{isActiveNav === 'home' ? <hr /> : <></>}home</Link>
                                    <Link to={'/about'} className='font-text' onClick={() => setIsActiveNav('about')}>{isActiveNav === 'about' ? <hr /> : <></>}about</Link>
                                    <Link to={'/classes'} className='font-text' onClick={() => setIsActiveNav('classes')}>{isActiveNav === 'classes' ? <hr /> : <></>}classes</Link>
                              </div>
                        </div>
                        {/* logo */}
                        <div>
                              <Link to={'/'} className='font-title'>yoga <span className='text-red-500'>dev</span></Link>
                        </div>
                        <div className='py-14 hidden md:block '>
                              <div className='flex justify-between items-center gap-4 lg:gap-9'>
                                    <Link to={'/prices'} className='font-text' onClick={() => setIsActiveNav('prices')}>{isActiveNav === 'prices' ? <hr /> : <></>}prices</Link>
                                    <Link to={'/teacher'} className='font-text' onClick={() => setIsActiveNav('teacher')}>{isActiveNav === 'teacher' ? <hr /> : <></>}teacher</Link>
                                    <Link to={'/faq'} className='font-text' onClick={() => setIsActiveNav('faq')}>{isActiveNav === 'faq' ? <hr /> : <></>}faq</Link>
                              </div>
                        </div>
                        {/* btn */}
                        <button className='py-4 md:hidden sm:block'>
                              {isOpenClickMenu ? <MdOutlineCloseFullscreen size={25} onClick={() => setIsOpenClickMenu(!isOpenClickMenu)} /> : <CiMenuFries size={25} onClick={() => setIsOpenClickMenu(!isOpenClickMenu)} />}
                        </button>
                  </nav>
                  {/* click menu mobile */}
                  <div className={` w-full absolute md:hidden bg-cyan-400 transition-all duration-300 top-14 py-14 ${isOpenClickMenu ? 'left-0' : '-left-[1200px]'}`}>
                        <div className='flex flex-col space-y-5 justify-center text-center items-center'>
                              <Link to={'/'} className='font-text' onClick={() => setIsActiveNav('home')}>{isActiveNav === 'home' ? <hr /> : <></>}home</Link>
                              <Link to={'/about'} className='font-text' onClick={() => setIsActiveNav('about')}>{isActiveNav === 'about' ? <hr /> : <></>}about</Link>
                              <Link to={'/classes'} className='font-text' onClick={() => setIsActiveNav('classes')}>{isActiveNav === 'classes' ? <hr /> : <></>}classes</Link>
                              <Link to={'/prices'} className='font-text' onClick={() => setIsActiveNav('prices')}>{isActiveNav === 'prices' ? <hr /> : <></>}prices</Link>
                              <Link to={'/teacher'} className='font-text' onClick={() => setIsActiveNav('teacher')}>{isActiveNav === 'teacher' ? <hr /> : <></>}teacher</Link>
                              <Link to={'/faq'} className='font-text' onClick={() => setIsActiveNav('faq')}>{isActiveNav === 'faq' ? <hr /> : <></>}faq</Link>
                        </div>
                  </div>
            </section>
      )
}

export default Navbar