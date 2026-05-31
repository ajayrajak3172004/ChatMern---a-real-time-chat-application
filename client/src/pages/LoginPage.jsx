import React, { useContext, useState } from 'react'
import HeroTagline from '../components/HeroTagline'
import { Link } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { OtpInput } from '../components/OtpInput'

const LoginPage = () => {


    const [LoginData, setLoginData] = useState({

        email: '',
        password: '',

    })

    const { Login,otpSection,verifyEmail } = useContext(AuthContext)

    const handleChange = (e) => {
        setLoginData({
            ...LoginData,
            [e.target.name]: e.target.value
        });
    };


    const handleSubmitForm = (e) => {
        e.preventDefault()

        Login('login', LoginData)
        setLoginData({
            email: '',
            password: '',

        })
    }



    return (
        <>
            <div className='  w-full flex sm:h-screen p-5   lg:px-[15%] lg:py-[5%]'>

                <HeroTagline />


                <div className={` backdrop-blur-xl text-white  h-[100%]  w-[90%] lg:w-[50%]   overflow-hidden  rounded-2xl  `}>
                    <div className="flex flex-col  items-center h-full w-full p-6">

                        <h1 className="text-xl font-semibold mb-7 text-center"> { otpSection ? 'Verify OTP' : 'Login Your Account' }</h1>
                         
                          {otpSection && <p className='text-[12px] text-gray-400 my-4' >{`Check ${LoginData?.email.slice(0,5) || 'Email.'} OTP is only valid for 10 minutes.`} </p>}

                     {!otpSection &&   <form onSubmit={handleSubmitForm} className="flex flex-col gap-8 w-full px-4">



                            {/* Email */}
                            <div className="flex flex-col">
                                <label className="text-sm mb-1">Email Address</label>
                                <input
                                    type="email"
                                    className="p-2 rounded-lg bg-white/10 border border-white/20 outline-none focus:border-blue-400"
                                    placeholder="Enter your email"
                                    value={LoginData.email}
                                    name='email'
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="flex flex-col">
                                <label className="text-sm mb-1">Password</label>
                                <input
                                    type="password"
                                    className="p-2 rounded-lg bg-white/10 border border-white/20 outline-none focus:border-blue-400"
                                    placeholder="Enter password"
                                    value={LoginData.password}
                                    name='password'
                                    onChange={handleChange}
                                    required
                                />
                            </div>


                            {/* Login Link */}
                            <p className="text-sm  text-center">
                                Create a new account?{" "}
                                <Link to={'/signup'} className="text-blue-300 underline cursor-pointer">signup</Link>

                            </p>

                            {/* Submit */}
                            <button type='submit' className="bg-blue-600 hover:bg-blue-700 transition p-2 rounded-lg my-2 cursor-pointer">
                                Login
                            </button>
                        </form>
}

                        {/* ---------------- OTP INPUT ---------------- */}
                        {otpSection && (
                            <OtpInput email={verifyEmail} />
                        )}

                    </div>


                </div>

            </div>

        </>
    )
}

export default LoginPage
