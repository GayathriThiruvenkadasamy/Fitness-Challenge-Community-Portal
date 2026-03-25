import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as Yup from 'yup';
import axios from 'axios';
// import Navbar from '../Components/Navbar';
// import SignUp from './pages/SignUp'

function SignIn() {
  const [showPassword, setShowPassword] = useState(false);

  const[email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const schema = Yup.object({

    email: Yup.string().trim().email("Enter a Valid Email Address").required("Email is Required"),
    password: Yup.string().trim().matches(/[A-Z]/, "Password Must Contain one UpperCase Letter").matches(/[0-9]/, "atleast one number should include")
      .matches(/[a-z]/, "Must contain LowerCase Letters").required("Password is required")

  })

  const api_url = "http://localhost:5001/users"
  const checkUser = async () =>{
    try{
    const response = await axios.get(api_url)
    const users = response.data
    const user  = users.find(
      (u)=>u.email === email && u.password === password
    );
    if(user){
      setErrors("");
      localStorage.setItem("user", JSON.stringify(user))
      alert("Successfully LoggedIn");
      navigate(`/dashboard/${user.id}`);
    }else{
      setErrors("Invalid Email (or) Password")
    }
  }catch (err) {
      console.error(err);
      setErrors("Server error, please try again later");
    }


  }

  const formSignIn = async (e) => {

    e.preventDefault();

    try {
      await schema.validate(
        { email, password },
        { abortEarly: false }
      );
      setErrors({});
      checkUser();
      
    } catch (err) {

      const newError = {};
      if (err.inner && err.inner.length > 0) {
    // multiple validation errors
    err.inner.forEach((data) => {
      newError[data.path] = data.message;
    });
  } else if (err.path) {
    // single validation error
    newError[err.path] = err.message;
  } else {
    // fallback for unexpected errors
    console.error("Unexpected error:", err);
  }


      setErrors(newError);

    }
  }

  return (
    <div>
      {/* <Navbar /> */}
      <div className='min-h-screen md:bg-pink-100 '>
        <div className=' grid grid-cols md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4'>
          <div className='col-span-2 mt-5  md:ml-50 lg:ml-5 xl:ml-15 mr-10'>
            <h1 className='text-xl md:text-2xl pb-3 font-bold lg:text-3xl lg:ml-10 xl:ml-30'>Fit Sense</h1>
            <div className='flex flex-col justify-center'>
              <div className='border bg-white xl:ml-30 lg:ml-10 border-blue-200  mb-10 w-[400px] rounded-xl shadow-xl'>
                <h3 className='text-lg pt-4 pl-15 md:text-xl font-semibold lg:text-2xl'>Sign In</h3>
                <form onSubmit={formSignIn} className=' ml-5 mb-3 mr-5 mt-2 flex flex-col justify-center items-center shadow-lg '>
                  <input type='email' value={email} onChange={(e)=>setEmail(e.target.value)} className='p-3 ml-3 mt-3 mb-3 w-[300px] focus:outline-none focus:ring-2 rounded-lg focus:ring-blue-400 focus:ring-offset-2' placeholder='Email Address*' />
                  {
                    errors.email && (
                      <p className='font-semibold text-red-500 m-1'>{errors.email}</p>
                    )

                  }
                  <div className='relative ml-3'>
                    <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e)=>setPassword(e.target.value)} className='p-3 ml-3 mt-3 mb-3 w-[300px] focus:outline-none focus:ring-2 rounded-lg focus:ring-blue-400 focus:ring-offset-2' placeholder='Password*' />
                    <span className='absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer' onClick={() => setShowPassword(!showPassword)}>
                      <img src={showPassword ? '/images/visible.png' : '/images/hide.png'} alt='Toggle Password' className='w-5 h-5' />
                    </span>
                  </div>
                  {
                    errors.password && (
                      <p className='font-semibold text-red-500 m-1'>{errors.password}</p>
                    )

                  }
                  <button className='bg-blue-500 p-3 ml-3 mt-3 mb-3 w-[300px] focus:ring-2 rounded-lg focus:ring-blue-400 focus:ring-offset-2 cursor-pointer'>Sign In</button>
                </form>
                <div className='mt-1 px-3 py-1 ml-11 mb-1'>
                  <h4 className='text-md font-semibold'>New To FitSense ? <Link className='text-blue-700 font-bold text-md cursor-pointer' to='/customUser'>   Create Account</Link></h4>
                </div>
                <div className='w-[300px] flex items-center ml-15 mr-10 mb-3'>
                  <div className='flex-grow border-t border-gray-500'></div>
                  <span className='rounded-full font-semibold px-4 py-1 '>OR</span>

                  <div className='flex-grow border-t border-gray-500'></div>

                </div>
                <div className='ml-15'>
                <button className='hover:bg-gray-100 cursor-pointer p-3 border border-gray-400   mb-3 w-[300px] focus:ring-2 rounded-lg focus:ring-gray-600  focus:ring-offset-2'>
                  <div className='flex justify-center'>
                  <img src='/images/chrome.png' alt='' className='w-5 h-5' /> 
                  <h2 className='ml-2'>Continue With Google</h2>
                  </div>
                  </button>
                <button className='hover:bg-gray-100 cursor-pointer p-3 border border-gray-400  mt-3 mb-3 w-[300px] focus:ring-2 rounded-lg focus:ring-gray-600 focus:ring-offset-2'>
                  <div className='flex justify-center'>
                  <img src='/images/communication.png' alt='' className='w-5 h-5' /> 
                  <h2 className='ml-2'>Continue With FaceBook</h2>
                  </div>
                </button>
                <button className='hover:bg-gray-100 cursor-pointer p-3 border border-gray-400 mt-3 mb-3 w-[300px] focus:ring-2 rounded-lg focus:ring-gray-600 focus:ring-offset-2'>
                  <div className='flex justify-center'>
                  <img src='/images/apple-logo.png' alt='' className='w-5 h-5' /> 
                  <h2 className='ml-2'>Continue With Apple</h2>
                  </div>
                </button>
</div>
              </div>
            </div>
          </div>
          <div className='hidden md:flex col-span-2 rounded-lg'>
            <img src='/images/reg3.webp' className='w-auto lg:h-[725px] xl:h-[740px]' alt='' />
            {/* <video className=' w-full h-screen shadow-lg' src='/images/video.mp4' controls autoPlay={true} loop={true} ></video> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignIn