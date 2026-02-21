import React from 'react'
import C1 from '../assets/c1.jpg'
const ClassesUs = () => {
      return (
            <section className='w-full py-14 overflow-hidden'>
                  <main className='mt-12 container'>
                        {/* classes center */}
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6'>
                              {/* classes-left-text */}
                              <div className='flex flex-col justify-start items-start space-y-5'>
                                    <h3 className='font-group' data-aos='fade-up' data-aos-delay='300'>how we conduct our classes</h3>
                                    <p className='font-desc' data-aos='fade-up' data-aos-delay='600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cum officia obcaecati atque cumque quisquam quia sapiente laudantium voluptatibus quidem maiores quibusdam repellendus accusamus ducimus sint cupiditate minima veritatis, tempora at! Ipsum eius ex amet repellat error similique perferendis pariatur itaque sapiente tempora nisi velit eaque aperiam, illo impedit animi voluptatum perspiciatis, nulla in dolorem praesentium, enim quibusdam! Possimus animi eaque sint officiis aliquid quod. Obcaecati dolor nostrum excepturi deleniti ut tenetur officiis quibusdam facilis soluta, voluptatum harum sint quo accusamus dolore corporis quidem explicabo nihil. Obcaecati aliquid expedita, voluptatem molestiae ut provident reprehenderit, non dolor corporis animi, repellendus id nesciunt.</p>
                                    <p className='font-desc' data-aos='fade-up' data-aos-delay='900'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cum officia obcaecati atque cumque quisquam quia sapiente laudantium voluptatibus quidem maiores quibusdam repellendus accusamus ducimus sint cupiditate minima veritatis, tempora at! Ipsum eius ex amet repellat error similique perferendis pariatur itaque sapiente tempora nisi velit eaque aperiam, illo impedit animi voluptatum perspiciatis, nulla in dolorem praesentium, enim quibusdam! Possimus animi eaque sint officiis aliquid quod. Obcaecati dolor nostrum excepturi deleniti ut tenetur officiis quibusdam facilis soluta, voluptatum harum sint quo accusamus dolore corporis quidem explicabo nihil. Obcaecati aliquid expedita, voluptatem molestiae ut provident reprehenderit, non dolor corporis animi, repellendus id nesciunt.</p>
                                    <div data-aos='fade-up' data-aos-delay='1200'>
                                          <button className='btn'>book now</button>
                                    </div>
                              </div>
                              {/* classes-right-img*/}
                              <div data-aos='fade-up' data-aos-delay='450'>
                                    <img src={C1} alt="" className='w-full h-48 md:w-[590px] md:h-[590px] lg:w-[590px] lg:h-[530px] -rotate-3 rounded-lg hover:-rotate-0 duration-300 transition-all cursor-not-allowed' />
                              </div>
                        </div>
                  </main>
            </section>
      )
}

export default ClassesUs