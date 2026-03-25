import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { HashLink } from "react-router-hash-link";


function PublicNavbar() {
    // const user = JSON.parse(localStorage.getItem("user"));
    // const navigate = useNavigate();
    // const handlelogout = ()=>{
    //     localStorage.removeItem("user");
    //     navigate("/signin");
    // }

    return (
        <div className='flex justify-center'>
            <nav className='bg-gray-100 border border-blue-200 flex mt-3 justify-between items-center rounded-lg shadow-xl ml-3 fixed w-[400px]  md:w-[700px] lg:w-[900px] md:h-[60px] lg:h-[70px]'>
                           <div className='flex ml-2'>
                               {/* <img src='/images/treadmill-machine.png' alt='image' className='w-10 h-10 pt-5 rounded' /> */}
                               <h2 className='text-2xl font-semibold hidden md:flex '>F<span className='text-gray-500'>it</span>S<span className='text-gray-500'>ense</span></h2>
                           </div>
                           <div className='flex gap-15 p-5 justify-around '>
                               <Link to={`/`}>
                               <div className='flex flex-col md:flex-row'>
                               <img src='/images/computer-screen.gif' alt='dashboardimage' className=' md:w-7 md:h-7 lg:w-10 lg:h-10 rounded' />
                               <h6 className='lg:pt-2 md:pt-1 pl-1 text-black font-semibold'>Home</h6>
                               </div>
                               </Link>
                               <HashLink to={`/#howitworks`}>
                               <div className='flex flex-col md:flex-row'>
                               <img src='/images/challenge.gif' alt='challenges' className='md:w-7 md:h-7 lg:w-10 lg:h-10 rounded' />
                               <h6 className='lg:pt-2 md:pt-1 pl-1 text-black font-semibold'>How It Works</h6>
                               </div>
                               </HashLink>
                               <Link to={`/signin`} >
                               <div className='flex flex-col md:flex-row'>
                               <img src='/images/logout.gif' alt='logout' className='w-12 h-12 md:w-7 md:h-7 lg:w-10 lg:h-10 rounded' />
                               <h6 className='lg:pt-2 md:pt-1 pl-1 text-black font-semibold'>SignIn/SignOut</h6>
                               </div>
                               
                               </Link>
           
                           </div>
           
                       </nav>
        </div>
    )
}

export default PublicNavbar