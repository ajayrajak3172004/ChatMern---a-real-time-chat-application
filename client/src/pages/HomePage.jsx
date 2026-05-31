import React, { useState } from 'react'
import SideBar from '../components/SideBar.jsx'
import ChatContainer from '../components/ChatContainer.jsx'
import RightSideBar from '../components/RightSideBar.jsx'


const HomePage = () => {

 const [selectedUser,setSelectedUser] = useState(false)


  return (
    <div className='w-full flex gap-2  h-[100%] sm:h-screen p-5 lg:px-[5%] lg:py-[4%]'>

        <div className={` backdrop-blur-xl text-white w-full h-[100%]  grid grid-cols-1 ${selectedUser ? ' grid-cols-[100%] lg:grid-cols-[10%_80%] ' : ' grid-cols-[100%]  lg:grid-cols-[40%_60%]'}  overflow-hidden  rounded-2xl border-1 border-gray-500 `}>
        <SideBar />
        <ChatContainer />
        
        </div>
        <RightSideBar />
    </div>
  )
}

export default HomePage
