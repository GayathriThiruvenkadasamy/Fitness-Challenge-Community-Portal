import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';
// import Tracking from '../Components/Tracking'
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

function Dashboard() {

  const navigate = useNavigate();
  const location = useLocation();
  const { exercise } = location.state || {}
  const { userid } = useParams();
  const [user, setUser] = useState();
  const [enable, setEnable] = useState(false);
  useEffect(() => {
    axios.get(`http://localhost:5001/users/${userid}`)
      .then((res) => setUser(res.data)
      ).catch(err => {
        console.log(err)
      })
  }, [userid]);
    const dayCompleted = parseInt(localStorage.getItem("daysCompleted")) || 14;

  useEffect(()=>{
      const lastclick = localStorage.getItem("lastClick")
      const today = new Date().toDateString();
      if(lastclick === today){
        // console.log("Hi I am log activity")
        setEnable(false)
      }else{
        setEnable(true);
      }
  },[])

    // const daysCompleted = localStorage.setItem("daysCompleted", "14")

 const [userData, setuserData] = useState();
    const DaysJoined=()=>{
        const count = dayCompleted ;
        const total = count+1;
        setuserData(total);
        const date = new Date().toDateString();
        localStorage.setItem("daysCompleted", total);
        localStorage.setItem("lastClick",date);
        setEnable(false);
    }


  // if (!exercise || !user) {
  //   return (
  //     <div className="p-20 text-center">
  //       <h2 className="text-xl">Loading challenge details...</h2>
  //       <button onClick={() => navigate(-1)} className="text-blue-500 underline">Go Back</button>
  //     </div>
  //   );
  // }

  return (
    <div>
      <Navbar />
      <div>
        <div className='p-5 pt-25  bg-gray-100 '>
          <div className=' mt-10  lg:ml-20 lg:mr-20 rounded-lg'>
            <div className='flex  flex-row mt-2 gap-7'>
              <button className=' text-md bg-blue-100 rounded-lg hover:bg-blue-300 shadow-lg  text-gray-600 w-[100px] lg:mt-5 h-[25px]'>{exercise.category}</button>
              <button className=' text-md bg-blue-100 rounded-lg hover:bg-blue-300 shadow-lg  text-gray-600 w-[150px] lg:mt-5 h-[25px]'>16 Days Remaining</button>

            </div>
            <div className='flex justify-between mt-5 lg:w-[950px]'>
              <div className='mt-1'>
                <h1 className='text-4xl font-bold'>{exercise.title}</h1>
              </div>
              <div className='grid grid-cols-2 pt-3 pb-3 md:ml-50 lg:ml-0  mt-1 rounded-lg w-[150px]'>
                <div className='flex  items-center w-[50px] text-4xl'>🔥</div>
                <div className='flex flex-col w-[200px]'>
                  <h4 className='font-bold text-2xl'>{dayCompleted}</h4>
                  <h6 className='text-xl text-gray-600'>Days Streak</h6>
                </div>
              </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-20'>
              <div>
                {/* <Link to={/}>Back To Dashboard</Link> */}

                <div className='mt-3 lg:w-[700px]  p-5  border rounded-xl shadow-xl border-orange-500'>
                  <h1 className=' text-3xl font-bold  '>Daily Check-In</h1>
                  <div className='flex'>
                    <h4 className='mt-5 text-lg text-gray-600'>Have you completed today's activity? Log your progress to keep your streak alive</h4>
                    <button disabled={!enable} onClick={DaysJoined} className={`mt-3  w-[300px] lg:w-[250px] h-[40px] rounded-xl text-black font-semibold ${ enable?  "bg-orange-500 cursor-pointer" : "bg-gray-300"}` }>{enable ? "Log Today Activity" : "Come Back Tomorrow" }</button>
                  </div>
                </div>
                <div className='mt-5'>

                  <h2 className='text-2xl  font-bold'>Community Activity</h2>
                  <div className='bg-white mt-5 border border-blue-200 lg:w-[700px] rounded-lg pt-5 '>
                    <div className='flex flex-row gap-5 border-b pb-2 border-gray-400'>
                      <img src='/images/check.png' alt='profile' className='pl-3 w-10 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>Day 13</Link>
                          <p className='text-gray-700'>Completed morning {exercise.category} session</p>
                        </div>
                      </div>
                      <p className='text-md text-gray-700 lg:ml-70'>Today</p>

                    </div>
                    <div className='flex flex-row mt-2 gap-5 border-b pb-2 border-gray-400'>
                      <img src='/images/check.png' alt='profile' className='pl-3 w-10 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>Day 12</Link>
                          <p className='text-gray-700'>Completed morning {exercise.category} session</p>
                        </div>
                      </div>
                      <p className='text-md text-gray-700 lg:ml-70'>Yesterday</p>

                    </div>
                    <div className='flex flex-row mt-2 gap-5 border-b pb-2 border-gray-400'>
                      <img src='/images/check.png' alt='profile' className='pl-3 w-10 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>Day 11</Link>
                          <p className='text-gray-700'>Completed morning {exercise.category} session</p>
                        </div>
                      </div>
                      <p className='text-md text-gray-700 lg:ml-70'>2 days ago</p>

                    </div>
                    <div className='flex flex-row mt-2 gap-5 border-b pb-2 border-gray-400'>
                      <img src='/images/check.png' alt='profile' className='pl-3 w-10 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>Day 10</Link>
                          <p className='text-gray-700'>Completed morning {exercise.category} session</p>
                        </div>
                      </div>
                      <p className='text-md text-gray-700 lg:ml-70'>3 days ago</p>

                    </div>
                    <div className='flex flex-row gap-5 mt-2 border-b pb-2 border-gray-400'>
                      <img src='/images/check.png' alt='profile' className='pl-3 w-10 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>Day 9</Link>
                          <p className='text-gray-700'>Completed morning {exercise.category} session</p>
                        </div>
                      </div>
                      <p className='text-md text-gray-700 lg:ml-70'>4 days ago</p>

                    </div>
                   <div className='flex flex-row gap-5 mt-2 border-b pb-2 border-gray-400'>
                      <img src='/images/check.png' alt='profile' className='pl-3 w-10 h-8 rounded-full' />
                      <div className='flex flex-row'>
                        <div className='flex-row'>
                          <Link to="/product" className='cursor-pointer'>Day 8</Link>
                          <p className='text-gray-700'>Completed morning {exercise.category} session</p>
                        </div>
                      </div>
                      <p className='text-md text-gray-700 lg:ml-70'>5 days ago</p>

                    </div>
                  </div>
                </div>
                <div className='bg-white border border-blue-200 mt-10 lg:w-[700px] rounded-t rounded-lg'>

                  {/*  */}
                  {/* <Tracking /> */}
                  {/*  */}
                  <img src='/images/chart.webp' alt='yoga' className='w-full h-[500px] rounded-lg h-50 ' />

                </div>

              </div>
              <div>
                <div>
                  <div className='grid grid-cols-1 md:grid-cols-1  pb-3   mt-20 lg:mt-5 lg:ml-25 rounded-lg  w-[350px] md:w-[650px] lg:w-[380px]'>

                    <div className='lg:col-span-2 border pt-3 p-3 rounded-lg border-gray-300 bg-gray-200'>
                      <h5 className='text-xl font-bold'>Your Stats</h5>
                      <div className='flex mt-8 flex-row justify-between'>
                        <h5 className='text-md '>⛹️Days Completed</h5>
                        <h5 className='text-xl font-bold'>{dayCompleted}</h5>
                      </div>
                      <div className='flex mt-8 flex-row justify-between'>
                        <h5 className='text-md '>🏆Your Streak</h5>
                        <h5 className='text-xl font-bold'>14</h5>
                      </div>
                      <div className='flex mt-8 flex-row justify-between'>
                        <h5 className='text-md '>🔥Current rank</h5>
                        <h5 className='text-xl font-bold'>47</h5>
                      </div>
                    </div>
                    <div className='flex flex-col'>
                      <div className='lg:w-[380px] h-[400px] border border-blue-200 bg-white rounded-lg shadow-lg mt-8'>
                          <div className='p-7'>
                            <h1 className='text-xl font-bold'>Challenge</h1>
                            <div className='m-2 rounded-xl border border-blue-200 shadow-xl px-2 py-4 flex flex-col bg-gray-100'>
                                <h2 className='text-gray-700'>Target</h2>
                                <h3 className='font-semibold'>{exercise.title}</h3>
                            </div>
                            <div className='mt-5 ml-2 mr-2 border border-blue-200 mb-2 rounded-xl shadow-xl px-2 py-4 flex flex-col bg-gray-100'>
                                <h2 className='text-gray-700'>Category</h2>
                                <h3 className='font-semibold'>{exercise.category}</h3>
                            </div>
                            <div className='ml-2 mr-2 mb-2 mt-5 border border-blue-200 rounded-xl shadow-xl px-2 py-4 flex flex-col bg-gray-100'>
                                <h2 className='text-gray-700'>Duration</h2>
                                <h3 className='font-semibold'>{exercise.duration}</h3>
                            </div>
                          </div>
                      </div>
                      <div className='lg:w-[380px] h-[610px] border border-blue-200 bg-white rounded-lg shadow-lg mt-8'>
                        <div className='m-7 mt-7'>
                          <h5 className='text-lg font-semibold mb-5'>Suggested For You</h5>
                          <img src='/images/shoe.gif' alt='ai.suggested' className='rounded-lg shadow-lg w-[350px] h-[300px]' />
                          <button className='w-30 h-10 mt-7 rounded-lg shadow-xl bg-blue-100 cursor-pointer hover:bg-blue-500'>Walking</button>
                          <p className='mt-5  text-sm text-gray-800'>Just 30 minutes a day can strengthen your heart, clear your mind, and energize your body</p>
                          <div className='text-center'>
                            <button className='w-[310px] py-2 rounded-lg font-semibold cursor-pointer hover:bg-orange-500 shadow-xl bg-orange-400 mr-9 mt-5'>Join Challenge</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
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