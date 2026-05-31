import React, { useContext } from 'react'
import { ChatContext } from '../../context/ChatContext'
import { AuthContext } from '../../context/AuthContext'
import { RiRadioButtonLine } from "react-icons/ri";

const RightSideBar = () => {

  const { onlineUsers } = useContext(AuthContext)
  const { users, selectedUser,  setSelectedUSer} = useContext(ChatContext)

  const filterOnlineUsers = users?.filter((user) => onlineUsers.includes(user?._id))


  return (
    <div className={`bg-blue-400/10 backdrop-blur-2xl rounded-2xl text-white p-2 w-[18%] ${selectedUser ? 'hidden xl:block ' : 'hidden'}`}>
      <h2 className='font-semibold p-2'>Online users</h2>
      <div className=' p-4 w-full h-[400px] flex flex-col  gap-4 overflow-y-scroll scrollbar-hide'>

        {
          filterOnlineUsers?.length > 0 ? filterOnlineUsers?.map((user,i) => (
            
              <div onClick={()=>setSelectedUSer(user)} key={user?._id || i} className='cursor-pointer flex gap-2 justify-center items-center'>
                <div className='h-8 w-8 rounded-full overflow-hidden flex justify-center items-center relative'>
                  <img src={user.profilePic || 'profile1.jpg'} alt="logo" className="w-full h-full object-cover" />
                  <RiRadioButtonLine className='absolute bottom-0 z-0 text-green-400' />
                </div>
                <div>
                 <p>{user?.fullName}</p>
                
                </div>
                
              </div>

          

          ))
            :
            <p className='text-sm '>No user are online !</p>
        }






      </div>
    </div>
  )
}

export default RightSideBar
