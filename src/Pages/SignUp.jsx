import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addUser } from '../redux/exerciseslice';
import * as Yup from 'yup'
import axios from 'axios'
// import Navbar from '../Components/Navbar';

function Signup() {

  const [showpassword, setShowpassword] = useState(false);
  const [cshowpassword, setcshowpassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");
  const [cpassword, setCpassword] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const age = localStorage.getItem("Age");
  const gender = localStorage.getItem("Gender");
  const goal = localStorage.getItem("Goal");
  const weight = localStorage.getItem("Weight");
  const height = localStorage.getItem("Height");

  const navigate = useNavigate();
  const dispatch  = useDispatch();

  const Api_url = "http://localhost:5001/users";

  const createUser =async()=>{
    if(!name || !email || !number || !password ){
      return
    }

    const response = await axios.get(`${Api_url}?email=${email}`)

    if(response.data.length > 0){
      alert("User account already exists");
       navigate("/signup")
      return;
    }
    axios.post(Api_url, {
      name, email, number, password, age,gender,goal,weight, height
    }).then((res)=>{

      dispatch(addUser(res.data));
         setName("");
         setEmail("");
         setNumber("");
         setPassword("");
    });
  };

  const schema = Yup.object({
    name: Yup.string().trim().required("Name is Required"),
    email: Yup.string().trim().email("Please Enter a valid Email Address").required("Email is Required"),
    number: Yup.string().matches(/^\d{9}$/, "Enter 9 digit Number").required("Number is Required"),
    password: Yup.string().trim().matches(/[A-Z]/, "Password Must Contain one UpperCase Letter").matches(/[0-9]/, "atleast one number should include")
      .matches(/[a-z]/, "Must contain LowerCase Letters").required("Password is required"),
    cpassword: Yup.string().trim().oneOf([Yup.ref("password"), null],"Passwords Must Match").required("Confirm Password is required")

  })

  const formSubmit = async (e) => {

    e.preventDefault();

    try {
      await schema.validate(
        { name, email, number, password, cpassword },
        { abortEarly: false }
      );
      setErrors({});
      await createUser();
      setSuccess("Successfully Account Created");
      // createUser
      navigate("/signin")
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
    <div >
      {/* <Navbar /> */}
      <div className='min-h-screen bg-pink-100 w-full'>
        <div className=' grid grid-cols md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4'>
          <div className='lg:col-span-2  mt-15 ml-15 mr-10'>
            <h1 className='text-xl md:text-2xl pb-8 font-bold lg:text-3xl text-black'>Fit Sense</h1>
            <div className='flex flex-col justify-center'>
              <div className='border border-blue-300 bg-gray-100 w-[400px] shadow-2xl rounded-lg'>
                <h3 className='text-lg pt-4 pl-15 md:text-xl font-semibold lg:text-2xl text-black'>Sign Up</h3>
                <form onSubmit={formSubmit} className=' m-5 flex flex-col justify-center items-center shadow-lg '>
                  <input type='text' value={name} onChange={(e) => setName(e.target.value)} className='p-3 text-black ml-3 mt-3 mb-3 w-[300px] focus:outline-none focus:ring-2 rounded-lg focus:ring-blue-400 focus:ring-offset-2' placeholder='Name*' />
                  {
                    errors.name && (
                      <p className='font-semibold text-red-500 m-1'>{errors.name}</p>
                    )
                  }
                  <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} className='p-3 text-black ml-3 mt-3 mb-3 w-[300px] focus:outline-none focus:ring-2 rounded-lg focus:ring-blue-400 focus:ring-offset-2' placeholder='Email Address*' />
                  {
                    errors.email && (
                      <p className='font-semibold text-red-500 m-1'>{errors.email}</p>
                    )

                  }
                  <input type='text' value={number} onChange={(e) => setNumber(e.target.value)} className='p-3 text-black ml-3 mt-3 mb-3 w-[300px] focus:outline-none focus:ring-2 rounded-lg focus:ring-blue-400 focus:ring-offset-2' placeholder='Phone Number*' />
                  {
                    errors.number && (
                      <p className='font-semibold text-red-500 m-1'>{errors.number}</p>
                    )

                  }
                  <div className='relative  ml-3 '>
                    <input type={showpassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className='p-3 text-black  mt-3 mb-3 w-[300px] focus:outline-none focus:ring-2 rounded-lg focus:ring-blue-400 focus:ring-offset-2' placeholder='Password*' />
                    <span onClick={() => setShowpassword(!showpassword)} className='absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer'>
                      <img src={showpassword ? '/images/visible.png' : '/images/hide.png'} alt='Password' className='w-5 h-5' />
                    </span>
                  </div>
                  {
                    errors.password && (
                      <p className='font-semibold text-red-500 m-1'>{errors.password}</p>
                    )

                  }
                  <div className='relative ml-3'>
                    <input type={cshowpassword ? 'text' : 'password'} value={cpassword} onChange={(e) => setCpassword(e.target.value)} className='p-3 text-black mt-3 mb-3 w-[300px] focus:outline-none focus:ring-2 rounded-lg focus:ring-blue-400 focus:ring-offset-2' placeholder='Confirm Password*' />
                    <span onClick={() => setcshowpassword(!cshowpassword)} className='absolute text-white inset-y-0 right-0 pr-3 flex items-center cursor-pointer'>
                      <img src={cshowpassword ? '/images/visible.png' : '/images/hide.png'} alt='Toggle Password' className='w-5 h-5' />
                    </span>
                  </div>
                  {
                    errors.cpassword && (
                      <p className='font-semibold text-red-500 m-1'>{errors.cpassword}</p>
                    )
                  }
                  <button type='submit'   className='p-3 text-black bg-red-500 font-semibold ml-3 mt-3 mb-3 w-[300px] focus:outline-none focus:ring-2 rounded-lg focus:ring-blue-400 focus:ring-offset-2'>Create Account</button>
                  {
                    success && (
                      <p className='font-bold text-green-500  alert  m-1'>{success}</p>

                    )
                  }
                </form>
              </div>
            </div>
          </div>
          <div className='hidden md:flex col-span-2 rounded-lg'>
            <img src='/images/reg3.webp' className='w-[700px] h-[700px] lg:h-[725px] xl:h-[840px] hidden lg:flex rounded-r rounded-3xl' alt='' />
            {/* <video className=' w-full h-screen shadow-lg' src='/images/video.mp4' controls autoPlay={true} loop={true} ></video> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup