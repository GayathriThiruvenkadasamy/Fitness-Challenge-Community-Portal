import React from 'react'

function Footer() {
  return (
    <div>
        <div className='bg-gray-200 pb-20'>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-8 pb-20 border-b border-gray-500  md:w-[700px] lg:grid-cols-12 lg:w-full'>
                                <div className='lg:col-span-3 ml-20 mt-5 '>
                                    <div className='flex flex-row gap-3 mt-20 mb-5'>

                                        <h2 className='text-black text-xl'>FitSense</h2>

                                    </div>
                                    <h1 className='text-lg  text-gray-800 font-montserrat'>Join a community of fitness enthusiasts and achieve your goals together
                                    </h1>
                                    
                                </div>
                                <div className='lg:col-span-3 ml-20 md:ml-2   mt-25 '>
                                    <h2 className='text-black text-xl'>Product</h2>
                                    <h2 className='text-gray-800 cursor-pointer text-lg pt-7'>Plan for your Goal</h2>
                                    <h2 className='text-gray-800 cursor-pointer text-lg'>Features</h2>
                                    <h2 className='text-gray-800 cursor-pointer text-lg'>How It Works</h2>

                                </div>
                                
                                <div className='lg:col-span-3 ml-20 lg:ml-2  mt-25 '>
                                    <h2 className='text-black text-xl'>Company</h2>
                                    <h2 className='text-gray-800 cursor-pointer text-lg pt-7'>About Us</h2>
                                    <h2 className='text-gray-800 cursor-pointer text-lg'>Blog</h2>
                                    <h2 className='text-gray-800 cursor-pointer text-lg'>Careers</h2>

                                </div>
                                
                                <div className='lg:col-span-3 ml-20 md:ml-2   mt-25 '>
                                    <h2 className='text-black  text-xl'>Legal</h2>
                                    <h2 className='text-gray-800 cursor-pointer text-lg pt-7'>Privacy Policy</h2>
                                    <h2 className='text-gray-800 cursor-pointer text-lg'>Terms of Service</h2>
                                    <h2 className='text-gray-800 cursor-pointer text-lg'>Contact</h2>

                                </div>
                            </div>
                                <div className='pt-15'>
                                    <h5 className='text-center text-black'>&copy; FitSense All Rights Reserved</h5>
                                </div>
                        </div>
    </div>
  )
}

export default Footer