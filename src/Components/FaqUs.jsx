import React, { useState } from 'react'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa6'

const FaqUs = () => {
      const faqsData = [
            {
                  id: 1,
                  question: 'this is 1st question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat nostrum ab exercitationem ipsam sit, quos tenetur iusto?'
            },
            {
                  id: 2,
                  question: 'this is 2nd question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat nostrum ab exercitationem ipsam sit, quos tenetur iusto?'
            },
            {
                  id: 3,
                  question: 'this is 3rd question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat nostrum ab exercitationem ipsam sit, quos tenetur iusto?'
            },
            {
                  id: 4,
                  question: 'this is 4th question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat nostrum ab exercitationem ipsam sit, quos tenetur iusto?'
            },
            {
                  id: 5,
                  question: 'this is 5th question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat nostrum ab exercitationem ipsam sit, quos tenetur iusto?'
            },
      ]
            const [openIndex, setOpenIndex] = useState(0)
            const toggleFAQ = (index) => {
                  setOpenIndex(index === openIndex ? null : index)
            }
      return (
            <section className='w-full py-14 overflow-hidden'>
                  <main className='mt-12 container'>
                        {/* faq-center */}
                        <div className='flex justify-center flex-col items-center text-center'>
                              <h3 className='font-group' data-aos='zoom-in' data-aos-delay='300'>FAQs</h3>
                              <p className="font-desc" data-aos='zoom-in' data-aos-delay='600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat sunt dolorum temporibus distinctio corrupti labore eaque sint!</p>
                        </div>
                        <div className='w-full space-y-4 mt-7'>
                              {
                                    faqsData.map((items, index)=>(
                                          <div key={index.id} className='border relative w-full bg-blue-600 shadow-sm rounded-xl py-2 px-4 hover:bg-slate-950 border-gray-600' data-aos='fade-up' data-aos-delay='300'>
                                                <button onClick={()=> toggleFAQ(index)} className='font-group'>{items.question}
                                                      <span className='absolute right-3'>
                                                            {
                                                                  openIndex === index ? 
                                                                  (
                                                                        <FaChevronUp size={18}/>
                                                                  )
                                                                  :
                                                                  (
                                                                        <FaChevronDown size={18}/>
                                                                  )
                                                            }
                                                      </span>
                                                </button>
                                                {index === openIndex && (<div className='font-desc mt-4 mb-7'>{items.answer}</div>)}
                                          </div>
                                    ))
                              }
                        </div>
                  </main>
            </section>
      )
}

export default FaqUs