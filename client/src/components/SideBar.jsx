import React, { useContext, useEffect, useState } from 'react'
import { HiDotsVertical } from "react-icons/hi";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineLogin } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import { IoSearchOutline } from "react-icons/io5";
import SideBarUserCart from './SideBarUserCart';
import { AuthContext } from '../../context/AuthContext.jsx';
import { ChatContext } from '../../context/ChatContext.jsx';


const SideBar = () => {

    const [isMenu, setIsMenu] = useState(false)
    const [searchUser, setSearchuser] = useState('')
    const navigate = useNavigate()
    const { Logout, onlineUsers } = useContext(AuthContext)
    const { getAllUsers, users, selectedUser, isUsersLoading, unseenMessages } = useContext(ChatContext)
    const [filteredUsers, setFilteredUsers] = useState([]);

    const handlelogout = () => {
        Logout()
    }

    useEffect(() => {
        let filtered = searchUser ? users.filter((users) => users?.fullName.toLowerCase().includes(searchUser.toLowerCase())) : users;

        
    // Apply sorting right after filtering
    filtered = [...filtered].sort((a, b) => {
        const aCount = unseenMessages[a._id] || 0;
        const bCount = unseenMessages[b._id] || 0;
        return bCount - aCount;
    });


        setFilteredUsers(filtered);
    }, [searchUser, users,unseenMessages]);



    useEffect(() => {
        // console.log(users)
        getAllUsers()
    }, [onlineUsers])

   



    return (
        <div className={`bg-blue-400/10  ${selectedUser ? 'hidden lg:block' : 'block'} relative `}>

            <div className='flex justify-between m-2'>
                <img src="/logo-1.png" height={50} width={50} alt="logo" />
                <div onClick={() => setIsMenu(false)} className=' w-[80%] sm:w-[85%] md:w-[90%] lg:w-[75%] xl:w-[80%]  ml-[8%] md:ml-[5%] lg:ml-[1%] xl:ml-[10%]  flex justify-end absolute'>
                    <div className={`w-28 h-20  bg-purple-400/20  rounded-md p-2 ${!isMenu ? 'hidden' : 'block'}`}>
                        <p onClick={() => navigate('/profile')} className='cursor-pointer hover:text-purple-200 flex justify-evenly items-center gap-2 p-1'> <FaRegUser size={16} /> profile</p>
                        <p onClick={handlelogout} className='cursor-pointer hover:text-purple-200 flex justify-evenly items-center gap-2 p-1'> <MdOutlineLogin size={20} />Logout</p>
                    </div>
                </div>
                <div >

                    <HiDotsVertical className='cursor-pointer' size={20} onClick={() => { setIsMenu(!isMenu) }} />

                </div>

            </div>
            <div className='flex justify-between p-4'>

                <div className='flex gap-3 items-center bg-[#282142] w-full p-2 rounded-2xl'>
                    <IoSearchOutline size={24} />
                    <input onChange={(e) => setSearchuser(e.target.value)} value={searchUser} type='text' placeholder='search user...' className='w-full p-1 outline-none'></input>
                </div>

            </div>

            <div className=' p-4 h-[450px] flex flex-col gap-6 overflow-y-scroll scrollbar-hide'>

                {
                    !isUsersLoading ? filteredUsers?.map((user) => (
                        <SideBarUserCart key={user._id} user={user} />
                    ))
                        :
                        <p className='text-sm font-serif text-blue-400 flex justify-center items-center'>loading<img src='/loader3.webp' alt='loader' width={20} height={20}></img></p>
                }






            </div>

        </div>
    )
}

export default SideBar
