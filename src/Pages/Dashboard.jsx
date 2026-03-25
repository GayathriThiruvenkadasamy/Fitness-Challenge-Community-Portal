import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';
import { exercises } from '../Data/exerciseData';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import {useSelector, useDispatch} from 'react-redux';
import { setclient , addUser } from "../redux/exerciseslice.js";



function Dashboard() {

  const navigate = useNavigate();
  const { id } = useParams();
  const [user, setUser] = useState();
  const [aiResult, setAiResult] = useState("");
  const challenges = parseInt(localStorage.getItem("JoinedChallenges")) || "14"

  const API_Key = "AIzaSyDgbwD0W_mv8-a1JA_3ePgsIiND2RknxvY";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_Key}`

  const [load, setLoad] = useState(false);

  const data = useSelector((state)=> state.user.data);

  const dispatch = useDispatch();
  const Api_url= "http://localhost:5001/users";

useEffect(() => {
    axios.get(Api_url).then((res) => {
      dispatch(setclient(res.data)); // load all users into Redux
    });
  }, [dispatch]);

  console.log(data);

  async function geminiIntegration() {
    // console.log(${user?.goal})  
    const prompt = `  
        Provide a summary checklist for "${user?.goal}" in weight of "${user?.weight}"Kg and height "${user?.height}"cm.
        Include:
        - How to achieve this 
        - what steps I want to take next

        Write at least 20 words`;
    setLoad(true)
    await axios.post(url,
      {
        contents: [{ role: "user", parts: [{ text: prompt }] }]
      },
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    ).then((response) => {
      const data = response.data;
      
      setAiResult(data?.candidates?.[0]?.content?.parts?.[0]?.text);
      console.log(aiResult);
      setLoad(false)
    }).catch((err) => {
      console.error(JSON.stringify(err.response.data, null, 2));
      if (err.response?.status === 429) {
        const retryDelay = err.response.data?.error?.details?.find(d => d['@type'].includes('RetryInfo'))?.retryDelay;
        console.warn(`Quota exceeded. Retry after ${retryDelay || '30s'}`);
      } else {
        console.error(err);
      }
    })

  }



  useEffect(() => {
    axios.get(`http://localhost:5001/users/${id}`)
      .then((res) => setUser(res.data)
      ).catch(err => {
        console.log(err)
      })
  }, [id]);

  const daycompleted = localStorage.getItem("daysCompleted") || "14" ;

  // const [daycompleted, setDaycompleted] = useState(()=>{
  //   return localStorage.getItem("dayscompleted") || "14" ;
  // });
  // const [days, setDays] = useState("14");
  // const assignDays = localStorage.getItem("daysCompleted")
  // const daysCompleted = assignDays ? assignDays : days; 

const [challenge, setChallenge] = useState(()=>{
    return localStorage.getItem("JoinedChallenges") || "14" ;
  });



  if (!user) {
    return <p className="p-5">Loading user data...</p>;
  }

  return (
    <div>
      <Navbar />
      <div>
        <div className='lg:p-5  md:bg-gray-100 xl:pr-20 xl:pl-15'>
          <div className='p-8 mt-50 md:mt-30 border border-red-200 bg-red-100 xl:w-[1000px] ml-10 pr-5 lg:ml-15 xl:ml-27 lg:ml- lg:pr-5 xl:pr-30 rounded-lg'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 flex justify-between'>
              <div className=''>
                <h1 className=' text-3xl font-bold  '>Welcome Back, {user?.name}!👋</h1>
                <h4 className='mt-5 text-lg text-gray-600'>Keep up the great work! You're on a {daycompleted}-day streak.</h4>
              </div>
              <div>
                <div className='grid grid-cols-2 pt-3 pb-3 md:ml-50 lg:ml-30 xl:ml-70  mt-5 rounded-lg shadow-xl bg-gray-200 border border-blue-200 w-[150px]'>
                  <div className='flex justify-end items-center w-[50px] text-2xl'>🔥</div>
                  <div className='flex flex-col w-[100px]'>
                    <h4 className='font-bold text-xl'>{daycompleted}</h4>
                    <h6 className='text-sm text-gray-600'>Day Streak</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='p-8 mt-10  lg:ml-0  lg:mr-20 rounded-lg'>
            <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-6 gap-2'>
              <div className=' lg:col-span-4 pt-'>
                <div className='flex flex-row  justify-between '>
                  <h1 className=' text-3xl font-bold mt-5  '>My Activity Challenges</h1>
                  <button className=' text-md bg-blue-100 rounded-lg hover:bg-blue-400 shadow-lg cursor-pointer text-gray-600 w-[100px] lg:mt-5 h-[40px]' onClick={() => { navigate(`/browseChallenge`) }}>Browse More</button>
                </div>
                <div className=' pt-5 pb-5 '>
                  <div className='flex flex-col lg:flex-row justify-around gap-5'>

                    <div>
                      {
                        exercises.filter((exercise) => exercise.title === "Morning Yoga Flow").
                          map((exercise) => (
<div key={exercise.id}>

                            <div onClick={() => navigate(`/userChallenge/${user.id}`, { state: { exercise } })} className='bg-white border pb-5 cursor-pointer w-[350px] md:w-[650px] lg:w-[300px] xl:w-[330px] border-blue-200 rounded-t rounded-lg'>
                              
                                <img src={exercise.image} alt='' className='w-full h-50 rounded-t ' />
                                <div className='flex mb-5 m-2 flex-row gap-7'>
                                  <button className=' text-md bg-red-300 rounded-lg hover:bg-purple-600 shadow-lg cursor-pointer text-black w-[100px] lg:mt-5 h-[30px]'>{exercise.category}</button>
                                  <button className=' text-md bg-blue-100 rounded-lg hover:bg-blue-400 shadow-lg cursor-pointer text-gray-600 w-[100px] lg:mt-5 h-[30px]'>{exercise.level}</button>

                                </div>
                                <div className='pl-5'>
                                  <h3 className='mt-4 text-xl font-semibold'>{exercise.title}</h3>
                                  <div className="w-70 bg-gray-200 m-2 rounded-full h-3">
                                    <div className="bg-orange-500 h-3 rounded-full" style={{ width: "60%" }}></div>
                                  </div>
                                  <p className='text-md text-gray-700 mt-2'>👥 {exercise.participants}</p>
                                  <p className='text-gray-700'>📅 {exercise.duration}</p>

                                </div>
                              </div>
                            </div>
                          ))


                      }
                    </div>
                    <div>
                      {
                        exercises.filter((exercise) => exercise.title === "Cycling Endurance Ride").
                          map((exercise) => (

                            <div onClick={() => navigate(`/userChallenge/${user.id}`, { state: { exercise } })} className='bg-white border pb-5 cursor-pointer w-[350px] md:w-[650px] lg:w-[300px] xl:w-[330px] border-blue-200 rounded-t rounded-lg'>
                              <div key={exercise.id}>

                                <img src={exercise.image} alt='' className='w-full h-50 rounded-t ' />
                                <div className='flex mb-5 m-2 flex-row gap-7'>
                                  <button className=' text-md bg-red-300 rounded-lg hover:bg-purple-600 shadow-lg cursor-pointer text-black w-[100px] lg:mt-5 h-[30px]'>{exercise.category}</button>
                                  <button className=' text-md bg-blue-100 rounded-lg hover:bg-blue-400 shadow-lg cursor-pointer text-gray-600 w-[100px] lg:mt-5 h-[30px]'>{exercise.level}</button>

                                </div>
                                <div className='pl-5'>
                                  <h3 className='mt-4 text-xl font-semibold'>{exercise.title}</h3>
                                  <div className="w-70 bg-gray-200 m-2 rounded-full h-3">
                                    <div className="bg-orange-500 h-3 rounded-full" style={{ width: "60%" }}></div>
                                  </div>
                                  <p className='text-md text-gray-700 mt-2'>👥 {exercise.participants}</p>
                                  <p className='text-gray-700'>📅 {exercise.duration}</p>

                                </div>
                              </div>
                            </div>
                          ))


                      }
                    </div>
                  </div>
                </div>

                {/* community activity */}
                <div>

                  <h2 className='text-2xl  font-bold'>Community Activity</h2>
                  <div className='bg-white mt-5 border border-blue-200 w-[370px] md:w-[650px] rounded-lg pt-5 '>
                    <div className='flex flex-row gap-5 border-b pb-2 border-gray-400'>
                      <img src='/images/nature.png' alt='profile' className='pl-3 w-8 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>runner_mike</Link>
                          <p className='text-gray-700'>2 hours ago</p>
                        </div>
                        <h4 className='ml-5'>completed the 30-Days morning Yoga Challenge! 🎉</h4>
                      </div>
                      <p className='text-xl'>🏆</p>
                    </div>
                    <div className='flex flex-row gap-5 pt-5 border-b pb-2 border-gray-400'>
                      <img src='/images/nature.png' alt='profile' className='pl-3 w-8 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>yoga_emma</Link>
                          <p className='text-gray-700'>4 hours ago</p>
                        </div>
                        <h4 className='ml-5'>reached 50 miles in the Run 100 Miles challenge! 🏃‍♀️</h4>
                      </div>
                      <p className='text-xl'>💹</p>

                    </div>
                    <div className='flex flex-row gap-5 pt-5 border-b pb-2 border-gray-400'>
                      <img src='/images/nature.png' alt='profile' className='pl-3 w-8 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>strong_alex</Link>
                          <p className='text-gray-700'>6 hours ago</p>
                        </div>
                        <h4 className='ml-5'>joined the Strength Training Bootcamp</h4>
                      </div>
                    </div>
                    <div className='flex flex-row gap-5 pt-5 border-b pb-2 border-gray-400'>
                      <img src='/images/nature.png' alt='profile' className='pl-3 w-8 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>walker_lisa</Link>
                          <p className='text-gray-700'>8 hours ago</p>
                        </div>
                        <h4 className='ml-5'>earned the 'Early Bird' badge for 7 consecutive morning check-ins! 🏆</h4>
                      </div>
                      <p className='text-xl'>🏆</p>

                    </div>
                    <div className='flex flex-row gap-5 pt-5 border-b pb-2 border-gray-400'>
                      <img src='/images/nature.png' alt='profile' className='pl-3 w-8 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>runner_mike</Link>
                          <p className='text-gray-700'>9 hours ago</p>
                        </div>
                        <h4 className='ml-5'>completed the 30-Days morning Yoga Challenge! 🎉</h4>
                      </div>
                      <p className='text-xl'>💜</p>

                    </div>
                    <div className='flex flex-row gap-5 pt-5  pb-2'>
                      <img src='/images/nature.png' alt='profile' className='pl-3 w-8 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>runner_mike</Link>
                          <p className='text-gray-700'>11 hours ago</p>
                        </div>
                        <h4 className='ml-5'>completed the 30-Days morning Yoga Challenge! 🎉</h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* <div> */}
                <div className='grid grid-cols-1 md:grid-cols-1  pb-3   mt-20 lg:mt-5 lg:ml-23 rounded-lg  w-[350px] md:w-[650px] lg:w-[300px] xl:w-[350px]'>

                  <div className='lg:col-span-2 border pt-3 p-3 rounded-lg border-gray-300 bg-gray-200'>
                    <h5 className='text-xl font-bold'>Your Stats</h5>
                    <div className='flex mt-8 flex-row justify-between'>
                      <h5 className='text-md '>⛹️Challenges Joined</h5>
                      <h5 className='text-xl font-bold'>{challenges}</h5>
                    </div>
                    <div className='flex mt-8 flex-row justify-between'>
                      <h5 className='text-md '>🏆Completed</h5>
                      <h5 className='text-xl font-bold'>8</h5>
                    </div>
                    <div className='flex mt-8 flex-row justify-between'>
                      <h5 className='text-md '>🔥Current Streak</h5>
                      <h5 className='text-xl font-bold'>{daycompleted}</h5>
                    </div>
                  </div>
                  <div className='flex flex-col'>
                    <div className='lg:w-[300px] xl:w-[350px] h-[500px] border border-blue-200 bg-white rounded-lg shadow-lg mt-8'>
                      <div className='lg:col-span-2 border pt-3 p-3 rounded-lg border-gray-300 bg-gray-200'>
                        <h5 className='text-xl font-bold'>AI Suggestions</h5>
                        <div className='flex mt-8 flex-row justify-between'>
                          <h5 className='text-md '>⛹️Your Weight</h5>
                          <h5 className='text-xl font-semibold'>{user?.weight}Kg</h5>
                        </div>
                        <div className='flex mt-8 flex-row justify-between'>
                          <h5 className='text-md '>🏆Height</h5>
                          <h5 className='text-xl font-semibold'>{user?.height}cm</h5>
                        </div>
                        <div className='flex mt-8 flex-col justify-between'>
                          <h5 className='text-md '>🔥Your Goal:</h5>
                          <h5 className='text-xl font-bold'>{user?.goal}</h5>
                        </div>
                        <div>
                          <button onClick={geminiIntegration} className='w-full h-8 cursor-pointer mt-5 rounded-xl shadow-xl bg-orange-500'>Get AI Suggestions</button>
                          <div className='bg-white'>
                            <div className='pt-3 mt-5' >
                              {
                                load ? (
                                  <div>
                                    <div className='text-md text-black mb-2 w-[350px] h-[150px] text-center'>
                                      <div className='flex justify-center flex-col items-center'>
                                      <img src='/images/loading.gif' alt='loading' className='w-15 h-15' />
                                      <p className='text-center'>AI Suggestions are Loading</p>
                                      </div>
                                      </div>
                                  </div>
                                ) : (
                              <textarea className='mb-2 w-[350px] h-[150px]' readOnly value={aiResult}></textarea>

                                )
                              }

                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='lg:w-[300px] xl:w-[350px] h-[610px] border border-blue-200 bg-white rounded-lg shadow-lg mt-8'>
                      <div className='m-7 mt-7'>
                        <h5 className='text-lg font-semibold mb-5'>Suggested For You</h5>
                        <img src='/images/shoe.gif' alt='ai.suggested' className='rounded-lg shadow-lg w-[350px] h-[300px]' />
                        <button className='w-30 h-10 mt-7 rounded-lg shadow-xl bg-blue-100 cursor-pointer hover:bg-blue-500'>Walking</button>
                        <p className='mt-5  text-sm text-gray-800'>Just 30 minutes a day can strengthen your heart, clear your mind, and energize your body</p>
                        <div className='text-center'>
                          <button onClick={()=> navigate("/browseChallenge")} className='w-[310px] lg:w-[250px] xl:w-[310px] py-2 rounded-lg font-semibold cursor-pointer hover:bg-orange-500 shadow-xl bg-orange-400 mr-9 mt-5'>Join Challenge</button>
                        </div>
                      </div>
                    </div>
                  </div>
                {/* </div> */}
              </div>
            </div>
          </div>


        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Dashboard