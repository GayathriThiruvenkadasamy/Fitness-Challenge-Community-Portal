import React from 'react'
import { Link } from 'react-router-dom'
import PublicNavbar from '../Components/PublicNavbar'

function Home() {

    return (
        <div>
            <PublicNavbar />
            <div className='bg-gray-100  pl-15'>
                <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-3 pt-17 bg-gray-100 md:w-[900px]  lg:grid-cols-10 lg:w-full'>
                    <div className='lg:col-span-4 ml-15 pb-20'>
                        <div className='flex flex-row gap-3 mt-30 justify-center mb-10'>
                            <img src='/images/nature.png' alt='leaf' className='w-10 h-10' />
                            <div className='text-md text-black flex flex-col'>

                                <h2 className=''>Editor's Choice</h2>
                                <h2 className='text-gray-500'>1,39,000+ Reviews</h2>
                            </div>
                            <img src='/images/nature.png' alt='leaf' className='w-10 h-10 md:w-[]' />

                        </div>
                        <h1 className='text-5xl  text-black font-montserrat'>Smart Planning, Faster Progress</h1>
                        <h6 className='pt-5 text-xl text-gray-500'>Fitsense designs a workout plan that evolves with your body, recovery, and progress. Always know your next move-without second‑guessing what’s right for you</h6>
                        <div className='flex justify-center items-center'>
                            <Link to='/customUser'>
                                <button className='bg-red-500 focus:outline-none text-xl cursor-pointer text-white font-bold m-8 p-3 rounded-lg w-[400px]'>Start Now</button>
                            </Link>
                        </div>
                    </div>
                    <div className='lg:col-span-6 m-15 mt-20 pr-15'>
                        <img src='/images/Home1.webp' alt='mobile app' className='rounded-2xl shadow-2xl ml-15 mr-10 lg:mt-50 xl:mt-1' />
                    </div>
                </div>
                <div className='flex justify-center'>
                    <div className='bg-gray-300 rounded-xl shadow-xl lg:w-[900px] p-10'>
                        <div className='flex flex-row justify-center items-center gap-25'>
                            <div className='flex flex-col'>
                                <div className='flex justify-center'>
                                    <img src='/images/satisfaction.png' alt='star' className='w-10 h-10 ' />
                                </div>
                                <h6 className='text-lg font-semibold text-black ' >4.8ratings</h6>
                            </div>

                            <div className='flex flex-col pt-4'>
                                <h1 className='text-2xl font-bold text-center text-black'>15M+</h1>
                                <h6 className='text-lg font-semibold text-gray-700 '>DownLoads</h6>
                            </div>
                            <div className='flex flex-col pt-4'>
                                <h1 className='text-2xl font-bold text-center text-black '>120M+</h1>
                                <h6 className='text-lg font-semibold text-gray-700 '>Workout Logged</h6>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <div className='grid grid-cols-1 md:grid-cols-1  lg:grid-cols-2 gap-3  bg-gray-100 md:w-[900px] lg:grid-cols-10 lg:w-full'>
                        <div className='lg:col-span-4 ml-30 pb-20' id='howitworks'>
                            <div className='flex flex-row gap-3 mt-30 justify-center mb-10'>

                                <h2 className='text-gray-500 text-xl'>🏋️Personalised Workouts</h2>

                            </div>
                            <h1 className='text-5xl  text-black font-montserrat'>A plan made for you and your goals
                            </h1>
                            <h6 className='pt-5 text-xl text-gray-500'>Fitsense takes the hassle out of strength training by building a personalized routine that adapts as you progress—so you can focus on lifting, not on planning.</h6>
                            <div className='flex justify-center items-center'>
                                {/* <button className='bg-red-500 focus:outline-none text-xl cursor-pointer text-white font-bold m-8 p-3 rounded-lg w-[400px]'>Start Now</button> */}
                            </div>
                        </div>
                        <div className='lg:col-span-6 m-15 mt-20 pr-15'>
                            <img src='/images/home3.webp' alt='mobile app' className='rounded-2xl shadow-2xl ml-15 mr-10 lg:mt-40 xl:mt-1' />
                        </div>
                    </div>
                </div>
                <div>
                    <div className='grid grid-cols-1 md:grid-cols-1  lg:grid-cols-2 gap-8  bg-gray-100 md:w-[900px] lg:grid-cols-10 lg:w-full'>
                        <div className='lg:col-span-4 ml-15 mt-20 pb-10'>
                            <img src='/images/track.png' alt='mobile app' className='rounded-2xl shadow-2xl ml-15 mr-10 lg:mt-30 xl:mt-1' />

                        </div>
                        <div className='lg:col-span-6 mt-5 ml-15 mr-15 mb-5 pl-15 pr-15'>
                            <div className='flex flex-row gap-3 mt-20 mb-10'>

                                <h2 className='text-black text-xl'>💹Smart Tracking</h2>

                            </div>
                            <h1 className='text-5xl  text-black font-montserrat'>Track progress in real time
                            </h1>
                            <h6 className='pt-5 text-xl text-gray-500'>Fitsense tracks your performance over time and adapts your recommendations as you improve—so you’re always moving forward with confidence.</h6>
                            <div className='flex justify-center items-center'>
                                {/* <button className='bg-red-500 focus:outline-none text-xl cursor-pointer text-white font-bold m-8 p-3 rounded-lg w-[400px]'>Start Now</button> */}
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='grid grid-cols-1 md:grid-cols-1  lg:grid-cols-2 gap-3  bg-gray-100 md:w-[900px] lg:grid-cols-10 lg:w-full'>
                            <div className='lg:col-span-4 ml-40  '>
                                <div className='flex flex-row gap-3 mt-17 mb-5'>

                                    <h2 className='text-black text-xl'>Got a moment?</h2>

                                </div>
                                <h1 className='text-4xl  text-black font-montserrat'>Let’s build your personalized workout plan.
                                </h1>
                                {/* <h6 className='pt-5 text-xl text-gray-500'>Fitsense takes the hassle out of strength training by building a personalized routine that adapts as you progress—so you can focus on lifting, not on planning.</h6> */}
                                <div className='flex items-center mb-5'>
                                    <Link to='/customUser'>
                                    <button className='bg-red-500 focus:outline-none text-xl cursor-pointer text-white font-bold mt-10 p-3 rounded-lg w-[400px]'>Start Now</button>
                                    </Link>
                                </div>
                            </div>
                            <div className='lg:col-span-6  pl-50 mr-10 mt-10 pr-15'>
                                <img src='/images/homelast.jpg' alt='mobile app' className='rounded-2xl shadow-2xl lg:mt-40 xl:mt-1 ml-15 mr-10' />
                            </div>
                        </div>
                        
                    </div>

                </div>
            </div>
            <div className='bg-gray-200 pb-20'>
                            <div className='grid grid-cols-1 md:grid-cols-2  gap-8 pb-20 border-b border-gray-500  w-1/2 md:w-[900px] lg:grid-cols-12 lg:w-full'>
                                <div className='lg:col-span-3 ml-20 mt-5 '>
                                    <div className='flex flex-row gap-3 mt-20 mb-5'>

                                        <h2 className='text-black text-xl'>FitSense</h2>

                                    </div>
                                    <h1 className='text-lg  text-black font-montserrat'>Join a community of fitness enthusiasts and achieve your goals together
                                    </h1>

                                </div>
                                <div className='lg:col-span-3   mt-25 '>
                                    <h2 className='text-black text-xl'>Product</h2>
                                    <h2 className='text-gray-600 cursor-pointer text-lg pt-7'>Plan for your Goal</h2>
                                    <h2 className='text-gray-600 cursor-pointer text-lg'>Features</h2>
                                    <h2 className='text-gray-600 cursor-pointer text-lg'>How It Works</h2>

                                </div>

                                <div className='lg:col-span-3   mt-25 '>
                                    <h2 className='text-black text-xl'>Company</h2>
                                    <h2 className='text-gray-600 cursor-pointer text-lg pt-7'>About Us</h2>
                                    <h2 className='text-gray-600 cursor-pointer text-lg'>Blog</h2>
                                    <h2 className='text-gray-600 cursor-pointer text-lg'>Careers</h2>

                                </div>

                                <div className='lg:col-span-3   mt-25 '>
                                    <h2 className='text-black  text-xl'>Legal</h2>
                                    <h2 className='text-gray-600 cursor-pointer text-lg pt-7'>Privacy Polycy</h2>
                                    <h2 className='text-gray-600 cursor-pointer text-lg'>Terms of Service</h2>
                                    <h2 className='text-gray-600 cursor-pointer text-lg'>Contact</h2>

                                </div>

                            </div>
                            <div className='pt-15'>
                                <h5 className='text-center text-black'>&copy; FitSense All Rights Reserved</h5>
                            </div>
                        </div>
        </div>
    )
}

export default Home