import React from 'react'
import A1 from '../assets/a1.jpg'
const AboutUs = () => {
      return (
            <section className='w-full overflow-hidden py-14'>
                  <main className='mt-12 container'>
                        {/* about */}
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6'>
                              <div data-aos='fade-right' data-aos-delay='450'>
                                    <img src={A1} alt="" className='w-full h-48 md:w-[590px] md:h-[590px] lg:w-[590px] lg:h-[530px] -rotate-3 rounded-lg hover:-rotate-0 duration-300 transition-all cursor-not-allowed' />
                              </div>
                              <div className='flex justify-start flex-col items-start space-y-4'>
                                    <h3 className='font-group' data-aos='fade-left' data-aos-delay='300'>about us</h3>
                                    <p className="font-desc" data-aos='fade-left' data-aos-delay='600'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Illum obcaecati quis error sed est maxime a architecto iusto deleniti recusandae explicabo adipisci nisi officia fugit dolorem quas provident, reprehenderit, nemo minus labore repellat nesciunt consequatur nihil? Expedita, quis pariatur rem cupiditate cum nobis, quam quisquam officiis sequi id molestiae ad? Voluptatibus, cum eos dicta consequuntur in mollitia! Quas ipsam dolores animi id placeat optio explicabo perferendis odit quia dicta. Sequi dignissimos quo minima modi beatae. Cupiditate repellendus ratione similique unde inventore blanditiis corrupti, ducimus ullam ipsum asperiores nemo itaque quisquam eos perferendis voluptatem laborum cum quidem sequi labore deserunt nulla.</p>
                                    <p className='font-desc' data-aos='fade-left' data-aos-delay='900'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perspiciatis laboriosam sint minima.</p>
                                    <p className="font-desc" data-aos='fade-left' data-aos-delay='1200'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Illum obcaecati quis error sed est maxime a architecto iusto deleniti recusandae explicabo adipisci nisi officia fugit dolorem quas provident, reprehenderit, nemo minus labore repellat nesciunt consequatur nihil? Expedita, quis pariatur rem cupiditate cum nobis, quam quisquam officiis sequi id molestiae ad? Voluptatibus, cum eos dicta consequuntur in mollitia! Quas ipsam dolores animi id placeat optio explicabo perferendis odit quia dicta. Sequi dignissimos quo minima modi beatae. Cupiditate repellendus ratione similique unde inventore blanditiis corrupti, ducimus ullam ipsum asperiores nemo itaque quisquam eos perferendis voluptatem laborum cum quidem sequi labore deserunt nulla.</p>
                                    <div data-aos='fade-left' data-aos-delay='1500'>
                                          <button className='btn'>book now</button>
                                    </div>
                              </div>
                        </div>
                  </main>
            </section>
      )
}

export default AboutUs