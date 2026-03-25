import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import * as Yup from 'yup'
function CustomUser() {
    const [nextdiv, setNextdiv] = useState("findplan")
    const [findplan, setFindPlan] = useState(true);
    const [age, setAge] = useState(false);
    const [gender, setGender] = useState(false);
    const [goal, setGoal] = useState(false);
    const [confirm, setConfirm] = useState(false);
    const [weight, setWeight] = useState(false);
    const [currentWeight, setCurrentWeight] = useState("");
    const [height, setHeight] = useState("");
    const [error, setError] = useState({});
    localStorage.setItem("Age", age);
    localStorage.setItem("Gender", gender);
    localStorage.setItem("Goal", goal);
    localStorage.setItem("Weight", currentWeight);
    localStorage.setItem("Height", height);

    const schema = Yup.object({
        currentWeight: Yup.string().matches(/^\d{1,3}$/, "Enter valid weight in Kilogram").required("Weight is Required"),
    })
    const schema2 = Yup.object({
        height: Yup.string().matches(/^\d{2,3}$/, "Enter valid height in Centimeters").required("Height is Required")

    })

    const weightCheck = async (e) => {
        e.preventDefault();
        try {
            await schema.validate(
                { currentWeight },
                { abortEarly: false }
            );
            setError({});
            setNextdiv("height")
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


            setError(newError);
        }

    };

    const heightCheck = async (e) => {
        e.preventDefault();
        try {
            await schema2.validate(
                { height },
                { abortEarly: false }
            )
            setError({});
            setNextdiv("confirm")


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


            setError(newError);
        }
    }

    return (
        <div>
            <div className='bg-gray-300 min-h-screen  flex-col flex justify-center items-center'>
                <div className='lg:w-[400px] w-[300px] md:w-[400px] h-screen rounded-xl bg-gray-100 p-8 border  m-5 border-blue-300'>
                    {
                        nextdiv === "findplan" && (
                            <div>
                                <div className='pt-3'>
                                    <h1 className='text-4xl mb-5 font-bold text-black'>Get Stronger your Way.</h1>
                                    <h5 className='text-2xl font-semibold text-gray-700'>Personalize your Plan for your goals and equipment</h5>
                                </div>
                                <div className='mt-10 flex justify-center'>
                                    <div>
                                        <button onClick={() => {
                                            setNextdiv("age");
                                            setAge(!age)
                                        }} className=' mb-8 bg-red-400 shadow-xl lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl font-semibold shadow-lg cursor-pointer'>Find Your Plan</button>
                                    </div>
                                </div>
                                <div className='flex justify-center mb-7'>
                                    <img src='/images/reg.webp' alt='collage' className='rounded-lg w-65 h-45 md:w-65 md:h-55 lg:pb-10 lg:w-75 lg:h-75' />
                                </div>
                            </div>

                        )
                    }
                    {
                        nextdiv === "age" && (
                            <div>
                                <div>
                                    <h6 className='text-gray-400 font-semibold cursor-pointer' onClick={() => setNextdiv("findplan")} >Go Back</h6>
                                </div>

                                <div className='mt-10'>
                                    <h3 className='text-xl font-semibold text-black pb-2'>How Old Are You?</h3>
                                    <h6 className='text-md text-gray-500'>We'll build a custom workout plan tailored to your needs.</h6>
                                </div>
                                <div className='mt-10 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setAge("18-30"); setNextdiv("gender") }} className=' mb-8 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>Age 18-30</button>
                                    </div>
                                </div>
                                {

                                }
                                <div className='mt-7 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setAge("31-45"); setNextdiv("gender") }} className=' mb-8 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>Age 31-45</button>
                                    </div>
                                </div>
                                <div className='mt-7 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setAge("46-60"); setNextdiv("gender") }} className=' mb-8 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>Age 46-60</button>
                                    </div>
                                </div>
                            </div>
                        )
                    }
                    {
                        nextdiv === "gender" && (
                            <div>
                                <div>
                                    <h6 className='text-gray-400 font-semibold cursor-pointer' onClick={() => setNextdiv("age")} >Go Back</h6>
                                </div>

                                <div className='mt-10'>
                                    <h3 className='text-xl font-semibold text-black pb-2'>What is your Gender?</h3>
                                    <h6 className='text-md text-gray-500'>Biological and societal factors influence training needs..</h6>
                                </div>
                                <div className='mt-10 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setGender("male"); setNextdiv("goal") }} className=' mb-8 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>Male</button>
                                    </div>
                                </div>

                                <div className='mt-7 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setGender("female"); setNextdiv("goal") }} className=' mb-8 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>Female</button>
                                    </div>
                                </div>
                                <div className='mt-7 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setGender("not prefer to say"); setNextdiv("goal") }} className=' mb-8 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>Prefer Not To Say</button>
                                    </div>
                                </div>
                            </div>
                        )
                    }
                    {
                        nextdiv === "goal" && (
                            <div>
                                <div>
                                    <h6 className='text-gray-400 font-semibold cursor-pointer' onClick={() => setNextdiv("gender")} >Go Back</h6>
                                </div>

                                <div className='mt-10'>
                                    <h3 className='text-xl text-black pb-2 font-semibold'>What is your Main Goal?</h3>
                                    <h6 className='text-md text-gray-500'>We will customize your plan to match</h6>
                                </div>
                                <div className='mt-10 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setGoal("Gain Muscle"); setNextdiv("weight") }} className=' mb-3 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'> 💪 Gain Muscle</button>
                                    </div>
                                </div>

                                <div className='mt-7 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setGoal("Loose Weight"); setNextdiv("weightLoose") }} className=' mb-3 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>🏋️ Lose Weight</button>
                                    </div>
                                </div>
                                <div className='mt-7 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setGoal("Loose Fat and Gain Muscle"); setNextdiv("weightLoose") }} className=' mb-3 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>🔥 Loose Fat and Gain Muscle</button>
                                    </div>
                                </div>
                                <div className='mt-7 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setGoal("Improve OverAll Fitness"); setNextdiv("weight") }} className=' mb-8 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>🏃‍♂️ Improve OverAll Fitness</button>
                                    </div>
                                </div>

                            </div>
                        )
                    }
                    {
                        nextdiv === "weightLoose" && (goal === "Loose Weight" || goal === "Loose Fat and Gain Muscle") && (
                            <div>
                                <div>
                                    <h6 className='text-gray-400 font-semibold cursor-pointer' onClick={() => setNextdiv("goal")} >Go Back</h6>
                                </div>

                                <div className='mt-10'>
                                    <h3 className='text-xl text-black font-semibold pb-2'>Your Target to focus?</h3>
                                    <h6 className='text-md text-gray-700'>We will customize your plan to match</h6>
                                </div>
                                <div className='mt-10 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setWeight("5kg"); setNextdiv("cweight") }} className=' mb-3 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'> 5 Kg</button>
                                    </div>
                                </div>

                                <div className='mt-7 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setWeight("10kg"); setNextdiv("cweight") }} className=' mb-3 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>10 Kg</button>
                                    </div>
                                </div>
                                <div className='mt-7 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setWeight("15kg"); setNextdiv("cweight") }} className=' mb-3 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>15 kg</button>
                                    </div>
                                </div>
                                <div className='mt-7 flex justify-center'>
                                    <div>
                                        <button onClick={() => { setWeight("25kg"); setNextdiv("cweight") }} className=' mb-8 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>25 kg</button>
                                    </div>
                                </div>

                            </div>
                        )
                    }
                    {
                        (nextdiv === "weight" || nextdiv === "cweight") && (
                            <div>
                                <div>
                                    <h6 className='text-gray-400 font-semibold cursor-pointer' onClick={() => setNextdiv("goal")} >Go Back</h6>
                                </div>

                                <div className='mt-10'>
                                    <h3 className='text-xl text-black pb-2 font-semibold'>Your Current Weight?</h3>
                                    <h6 className='text-md text-gray-500'>We will customize your plan to match</h6>
                                </div>
                                <form onSubmit={weightCheck}>

                                    <div className='mt-10 flex justify-center'>
                                        <div>
                                            <input type='text' value={currentWeight} onChange={(e) => setCurrentWeight(e.target.value)} className='p-3 text-black ml-3 mt-3 mb-3 w-[300px] focus:outline-none focus:ring-2 rounded-lg focus:ring-blue-400 focus:ring-offset-2' placeholder='Enter Your Current weight*' />
                                            {
                                                error.currentWeight && (
                                                    <p className='font-semibold text-red-500 m-1'>{error.currentWeight}</p>
                                                )

                                            }
                                        </div>
                                    </div>

                                    <div className='mt-7 flex justify-center'>
                                        <div>
                                            <button className=' mb-3 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-black font-semibold shadow-lg cursor-pointer'>Next</button>
                                        </div>
                                    </div>
                                </form>

                            </div>
                        )
                    }
                    {
                        nextdiv === "height" && (
                            <div>
                                <div>
                                    <h6 className='text-gray-400 font-semibold cursor-pointer' onClick={() => setNextdiv("weight")} >Go Back</h6>
                                </div>

                                <div className='mt-10'>
                                    <h3 className='text-xl text-black font-semibold pb-2'>Your Current height in Centimeters?</h3>
                                    <h6 className='text-md text-gray-500'>We will customize your plan to match</h6>
                                </div>
                                <form onSubmit={heightCheck}>
                                    <div className='mt-10 flex justify-center'>
                                        <div>
                                            <input type='text' value={height} onChange={(e) => setHeight(e.target.value)} className='p-3 text-black ml-3 mt-3 mb-3 w-[150px] md:w-[300px] focus:outline-none focus:ring-2 rounded-lg focus:ring-blue-400 focus:ring-offset-2' placeholder='Enter Your height*' required />
                                            {
                                                error.height && (
                                                    <p className='font-semibold text-red-500 m-1'>{error.height}</p>
                                                )
                                            }

                                        </div>
                                    </div>

                                    <div className='mt-7 flex justify-center'>
                                        <div>
                                            <button className=' mb-3 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'>Next</button>
                                        </div>
                                    </div>
                                </form>

                            </div>

                        )
                    }
                    {
                        nextdiv === "confirm" && (
                            <div>
                                <div>
                                    <h6 className='text-gray-400 font-semibold cursor-pointer' onClick={() => setNextdiv("goal")} >Go Back</h6>
                                </div>

                                <div className='mt-10'>
                                    <h3 className='text-2xl text-black text-center pb-2'>Life Changing</h3>
                                    <h3 className='text-xl text-black text-center pb-2'>⭐⭐⭐⭐⭐</h3>
                                    <h6 className='text-md text-gray-500 text-center mt-10'>“I’ve been using Fitsense for a long time now, and it’s been incredible for keeping me fit and building muscle. In just 1.5 years, with three workouts a week, I’ve lost 32 kilos [71 pounds] and gained significant muscle.”
                                    </h6>

                                    <p className='text-md text-black text-center mt-8'>-Jord</p>
                                </div>
                                <div className='mt-15 flex justify-center'>
                                    <div>
                                        <Link to='/signup'>
                                            <button className=' mb-3 bg-red-500 lg:w-[300px] md:w-[300px] w-[270px] p-3 md:p-4 rounded-xl text-white font-semibold shadow-lg cursor-pointer'> Continue</button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
        </div >
    )
}

export default CustomUser