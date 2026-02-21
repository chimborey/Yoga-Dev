import React from 'react'
import T2 from '../assets/t2.jpg'
import T1 from '../assets/t1.webp'
import T3 from '../assets/t3.webp'
const TeacherUs = () => {
      return (
            <section className='w-full py-14 overflow-hidden'>
                  <main className='mt-12 container'>
                        {/* teacher-center */}
                        <div className='flex justify-center flex-col items-center text-center'>
                              <h3 className='font-group' data-aos='zoom-in' data-aos-delay='300'>our expert teachers</h3>
                              <p className="font-desc" data-aos='zoom-in' data-aos-delay='600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat sunt dolorum temporibus distinctio corrupti labore eaque sint!</p>
                        </div>
                        {/* teacher-grid */}
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                              {/* grid01 */}
                              <div className='overflow-hidden w-full flex flex-col items-center space-y-3' data-aos='fade-up' data-aos-delay='300'>
                                    <img src={T1} alt="" className='w-full h-44 rounded-lg hover:scale-110 duration-300 transition-all cursor-pointer mt-9' />
                                    <p className='span-group'>serenity bliss</p>
                              </div>
                              {/* grid02 */}
                              <div className='overflow-hidden w-full flex flex-col items-center space-y-3' data-aos='fade-up' data-aos-delay='600'>
                                    <img src={T2} alt="" className='w-full h-44 rounded-lg hover:scale-110 duration-300 transition-all cursor-pointer mt-9' />
                                    <p className='span-group'>harmony lotus</p>
                              </div>
                              {/* grid03 */}
                              <div className='overflow-hidden w-full flex flex-col items-center space-y-3' data-aos='fade-up' data-aos-delay='1200'>
                                    <img src={T3} alt="" className='w-full h-44 rounded-lg hover:scale-110 duration-300 transition-all cursor-pointer mt-9' />
                                    <p className='span-group'>harmony lotus</p>
                              </div>
                        </div>
                  </main>
            </section>
      )
}

export default TeacherUs