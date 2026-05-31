import React, { useContext } from 'react'
import { ChatContext } from '../../context/ChatContext'

const InfoSection = () => {


    const { selectedUser } = useContext(ChatContext)


    return (
        <>

            <div className=' absolute  bg-[url("bg-5.avif")] bg-no-repeat bg-cover bg-center backdrop-blur-3xl sm:ml-52  md:ml-56 lg:ml-12  xl:ml-16 w-[90%] sm:w-[60%]  md:w-[70%] lg:w-[50%] h-[50%] gap-2 flex flex-col py-5 items-center  rounded-2xl '>
                <div className=" h-28 w-28  xl:h-20 xl:w-20 rounded-full overflow-hidden  shadow-md ">
                    <img
                        src={selectedUser?.profilePic || '/profile.jpg'}
                        alt="Profile"
                        className="w-full h-full object-cover relative"
                    />


                </div>

                {/* Profile Details */}
                <div className="space-y-3">
                    <div className="flex gap-4 justify-between">


                        <p className="text-gray-400">Full Name</p>
                        <p className="font-medium text-gray-200">{selectedUser?.fullName}</p>


                    </div>


                    <div className="flex gap-4 justify-between">
                        <p className="text-gray-400">Account Status</p>
                        <p className="font-medium text-green-400">Active</p>
                    </div>
                </div>

                {/* Divider */}
                <div className=" border-b border-white/10"></div>

                {/* Bio Section */}
                <div className='flex justify-center w-full content-stretch px-2'>

                    <p className="text-sm text-gray-200 break-all w-full leading-5 bg-white/5 p-3 rounded-xl">
                        {selectedUser?.bio?.slice(0, 120) || `Hii, i am ${selectedUser?.fullName}`}


                    </p>
                </div>



            </div>


        </>
    )
}

export default InfoSection
