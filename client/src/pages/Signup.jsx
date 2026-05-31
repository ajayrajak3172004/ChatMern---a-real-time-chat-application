import React, { useContext, useState } from 'react';
import HeroTagline from '../components/HeroTagline';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { OtpInput } from '../components/OtpInput';

const Signup = () => {

    const [SignupData, setSignupData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const { Login, otpSection ,verifyEmail} = useContext(AuthContext);

    const handleChange = (e) => {
        setSignupData({
            ...SignupData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmitForm = (e) => {
        e.preventDefault();
        Login('signup', SignupData);
    };

    return (
        <div className='w-full flex sm:h-screen p-5 lg:px-[15%] lg:py-[5%]'>

            <HeroTagline />

            <div className='backdrop-blur-xl text-white h-[100%] w-[90%] lg:w-[50%] overflow-hidden rounded-2xl'>
                <div className='flex flex-col justify-center items-center h-full w-full p-6'>
                    
                    <h1 className='text-xl font-semibold  text-center'>
                      { otpSection ? 'Verify OTP' : 'Create Your Account' }
                    </h1>
                    {otpSection && <p className='text-[12px] text-gray-400 my-4' >{`Check ${SignupData?.email.slice(0,5)+'*****@gamil.com.' || 'Email.'} OTP is only valid for 10 minutes.`} </p>}

                    {/* ---------------- SIGNUP FORM ---------------- */}
                    {!otpSection && (
                        <form onSubmit={handleSubmitForm} className='flex flex-col gap-5 w-full px-4'>

                            {/* Name */}
                            <div className='flex flex-col'>
                                <label className='text-sm mb-1'>Full Name</label>
                                <input
                                    type='text'
                                    className='p-2 rounded-lg bg-white/10 border border-white/20 outline-none focus:border-blue-400'
                                    placeholder='Enter your name'
                                    value={SignupData.fullName}
                                    name='fullName'
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div className='flex flex-col'>
                                <label className='text-sm mb-1'>Email Address</label>
                                <input
                                    type='email'
                                    className='p-2 rounded-lg bg-white/10 border border-white/20 outline-none focus:border-blue-400'
                                    placeholder='Enter your email'
                                    value={SignupData.email}
                                    name='email'
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className='flex flex-col'>
                                <label className='text-sm mb-1'>Password</label>
                                <input
                                    type='password'
                                    className='p-2 rounded-lg bg-white/10 border border-white/20 outline-none focus:border-blue-400'
                                    placeholder='Enter password'
                                    value={SignupData.password}
                                    name='password'
                                    onChange={handleChange}
                                    minLength={6}
                                    required
                                />
                            </div>

                            {/* Confirm Password */}
                            <div className='flex flex-col'>
                                <label className='text-sm mb-1'>Confirm Password</label>
                                <input
                                    type='password'
                                    className='p-2 rounded-lg bg-white/10 border border-white/20 outline-none focus:border-blue-400'
                                    placeholder='Re-enter password'
                                    value={SignupData.confirmPassword}
                                    name='confirmPassword'
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <p className='text-sm text-center'>
                                Already have an account?{' '}
                                <Link to='/login' className='text-blue-300 underline cursor-pointer'>
                                    Login
                                </Link>
                            </p>

                            {/* Submit */}
                            <button
                                type='submit'
                                className='bg-blue-600 hover:bg-blue-700 transition p-2 rounded-lg my-2 cursor-pointer'
                            >
                                Sign Up
                            </button>

                        </form>
                    )}

                    {/* ---------------- OTP INPUT ---------------- */}
                    {otpSection && (
                        <OtpInput  email={verifyEmail} />
                    )}

                </div>
            </div>
        </div>
    );
};

export default Signup;
