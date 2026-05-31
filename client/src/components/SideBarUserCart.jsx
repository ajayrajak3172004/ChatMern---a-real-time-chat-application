import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { ChatContext } from '../../context/ChatContext'
import toast from 'react-hot-toast'
import { useRef } from "react";
import { BiMessageRoundedAdd } from "react-icons/bi";

const SideBarUserCart = ({ user }) => {

    const { onlineUsers } = useContext(AuthContext)
    const { unseenMessages,  selectedUser, setSelectedUSer } = useContext(ChatContext)

    const [prevUnseen, setPrevUnseen] = useState({});
    const firstRender = useRef(true);





    useEffect(() => {

        // Ignore first render
        if (firstRender.current) {
            setPrevUnseen(unseenMessages);
            firstRender.current = false;
            return;
        }

        const oldVal = prevUnseen[user?._id] || 0;
        const newVal = unseenMessages[user?._id] || 0;

        const notificationSound = '/new-msg1.mp3';

       
        const audio = new Audio(notificationSound);

        setPrevUnseen(unseenMessages);

        // Show toast ONLY when unseen increases
        if (newVal > oldVal) {
            // toast.custom((t) => (
            //     <ToastNotification t={t} />
            // ));
            toast('New Message!', {
                icon: <BiMessageRoundedAdd className='text-[#4ADE80] font-semibold' size={20} />,

                
                style: {
                    background: '#262626', 
                    color: '#F0F0F0',   
                    padding: '12px 16px',
                    borderRadius: '10px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)', 
                    borderLeft: '4px solid #4ADE80', 
                },
                
                iconTheme: {
                    primary: '#4ADE80', 
                    secondary: '#262626',
                },
                duration: 4000, 
            });
            audio.currentTime = 0;
           
        audio.play().catch(error => {
            
            console.error("Audio play failed:", error);
            
        });
        }

    }, [unseenMessages]);


    return (
        <>
            <div className={`${selectedUser?._id == user?._id ? 'bg-blue-400/5' : ''} flex rounded-2xl gap-4 justify-center cursor-pointer`} onClick={() => setSelectedUSer(user)}>

                <div className='h-12 w-12 sm:h-10 sm:w-10 lg:h-12 lg:w-12 rounded-full overflow-hidden flex justify-center items-center'>
                    <img src={user.profilePic || 'profile.jpg'} alt="logo" className="w-full h-full object-cover" />
                </div>

                <div className='w-full px-1'>
                    <div className='items-center flex w-full justify-between'>
                        <p className='sm:text-sm lg:text-md'>{user?.fullName}</p>
                        {unseenMessages[user._id] > 0 && <div className='h-5 w-5 bg-purple-400 rounded-full flex justify-center items-center'>
                            <p className='rounded-full sm:text-sm lg:text-md'>{unseenMessages[user._id]}</p>
                        </div>
                        }
                    </div>

                    <p className={`${onlineUsers.includes(user._id) ? 'text-green-300' : 'text-gray-400 sm:text-sm lg:text-md'}`}>
                        {onlineUsers.includes(user._id) ? 'online' : 'offline'}
                    </p>
                </div>

            </div>

        </>
    )
}

export default SideBarUserCart
