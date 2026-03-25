import React from 'react'
import { exercises } from '../Data/exerciseData.js'
import Navbar from '../Components/Navbar.jsx'
import Footer from '../Components/Footer.jsx'
import { useState, useEffect } from "react";


function BrowseChallenge() {

    const [category, setCategory] = useState("All Category");
    const [title, setTitle] = useState("");
    console.log(category)
    const [level, setLevel] = useState("All Level");
    // const [challenge, setChallenge] useState("");
    const [joinChallenge, setJoinChallenge] = useState(
        parseInt(localStorage.getItem("JoinedChallenges"))  || 14 
    );
    const joinedChallenge=()=>{
        const count = joinChallenge;
        const total = count+1;
        setJoinChallenge(total);
        localStorage.setItem("JoinedChallenges", total)
    }
    const selectedExercise = exercises.filter(s =>{
    const searchTitle = ( title === "" || (s.title.trim().toLowerCase().includes(title)));
    const selectedCategory = (category === "All Category" || s.category === category);
    const selectedLevel = (level === "All Level" || s.level === level);
    return selectedCategory && selectedLevel && searchTitle
       } )
    return (
        <div className='bg-gray-100'>
            <Navbar />
            <div className='p-20 pt-50'>
                <div>
                    <h1 className='text-4xl font-bold'>Browse Challenges</h1>
                    <h6 className='mt-5'>Discover fitness challenges that match your goals and fitness level</h6>
                </div>
                <div className='grid grid-cols-1 mt-10 gap-5 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-12'>
                    <div className='col-span-8 rounded-lg shadow-xl flex p-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2'>
                        <input type='text' onChange={(e)=>setTitle(e.target.value)} className='w-full outline-none ' placeholder='Search challenges...' />
                        <img src='/images/search.png' alt='search' className='w-5 h-5 cursor-pointer' />
                    </div>
                    <div className='col-span-2 w-[100px] md:w-auto bg-white '>
                        <select onChange={(e)=>setCategory(e.target.value) } className='p-2 w-full outline-none'>
                            <option value="All Category">All Category</option>
                            <option value="Yoga">Yoga</option>
                            <option value="Strength">Strength</option>
                            <option value="Running">Running</option>
                            <option value="Walking">Walking</option>
                            <option value="Cardio">Cardio</option>
                            <option value="Cycling">Cycling</option>
                        </select>
                    </div>
                    <div className='col-span-2 ml-50 md:ml-auto bg-white'>
                        <select onChange={(e) => setLevel(e.target.value)} className='p-2 w-full outline-none'>
                            <option value="All Level">All Level</option>
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                        </select>
                    </div>
                </div>

                {/* exercise Page */}


                <div className='mt-20'>
                    <div>
                        <h3 className='text-sm text-gray-700 mb-10'>Challenges Joined: {joinChallenge} </h3>
                    </div>
                    <div className='grid grid-cols-1 gap-10 md:grid-cols-1 lg:grid-cols-3'>
                        {
                           selectedExercise.map(data => (
                                <div key={data.id} className='bg-white rounded-lg shadow-xl border pb-5 border-blue-200'>
                                    <img src={data.image} alt='' className='w-full h-50 rounded-t ' />
                                    <div className='flex mb-5 m-2 flex-row gap-7'>
                                        <button className=' text-md bg-red-300 rounded-lg hover:bg-purple-600 shadow-lg cursor-pointer text-black w-[100px] lg:mt-5 h-[30px]'>{data.category}</button>
                                        <button className=' text-md bg-blue-100 rounded-lg hover:bg-blue-400 shadow-lg cursor-pointer text-gray-600 w-[100px] lg:mt-5 h-[30px]'>{data.level}</button>

                                    </div>
                                    <div className='pl-5'>
                                        <h3 className='mt-4 text-xl font-semibold'>{data.title}</h3>
                                        <p className='text-sm text-gray-700 mt-2'>{data.description}</p>
                                        <p className='text-md text-gray-700 mt-2'>👥 {data.participants}</p>
                                        <p className='text-gray-700'>📅 {data.duration}</p>
                                        <button onClick={joinedChallenge} className=' text-md bg-orange-500 pt-2  pb-2 text-center text-white rounded-lg text-black hover:bg-orange-600 shadow-lg cursor-pointer font-semibold w-[100px] lg:w-[200px] xl:w-[300px] lg:mt-5 '>Join Challenge</button>

                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default BrowseChallenge