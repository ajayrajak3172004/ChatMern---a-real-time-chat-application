import React, { useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { ChatContext } from '../../context/ChatContext'
import { useContext } from 'react'
import { formatDate, formatTime } from '../../utils/dateFormatter'
import { IoMdCheckmark } from "react-icons/io";
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import { FaDeleteLeft } from "react-icons/fa6";

const MessageCart = ({message}) => {

const {  authUser } = useContext(AuthContext)
    const { deleteMessage } = useContext(ChatContext)
    const[selectedMessage,setSelectedMessage] = useState()
   const [show,setShow] = useState(false)

   const deletMessage = ()=>{
    console.log(selectedMessage)
    setShow(false)
    deleteMessage(selectedMessage?._id)
   }
    
   const handleClick =()=>{
    setShow(true)
    setSelectedMessage(message)
   }

    return (
        <>
            <div className={`w-full p-2  flex    ${message?.senderId ==  authUser?._id ? 'justify-end' : 'justify-start'}`}>
                
            {  message?.senderId===authUser?._id && <>
              {show && 
              <div className='p-2 flex flex-col gap-2 mr-2 w-[70%]  sm:w-[60%]   md:w-fit px-4 bg-black text-sm rounded-xl absolute'>
                <p>Are you sure to delete this message?</p>
                <div className='flex gap-16'>
                    <button onClick={deletMessage} className=' cursor-pointer text-red-400 font-semibold'>Yes</button>
                     <button onClick={()=>setShow(false)} className='cursor-pointer text-green-400 font-semibold'>No</button>
                </div>
                
            </div>
}
            <div>
                <FaDeleteLeft  size={15} className='cursor-pointer  w-5 h-5' onClick={handleClick} />
            </div>
            </>
}

                <div className= {`${message?.senderId ===  authUser._id? 'bg-red-600/10' : 'bg-blue-400/5'} w-[70%]  sm:w-[60%] lg:w-[50%] p-2 rounded-xl`}>

                    <p className='text-[10px] p-1 text-gray-300'>{formatTime(message?.createdAt) + " - "+ formatDate(message?.createdAt)}</p>

                   { message?.image && <img src={message?.image} alt='msg-img' ></img> }

                    <p className='text-sm p-2'>{message?.text}</p>

                    <div className='flex justify-end'>
                       
                       { message?.senderId ==authUser?._id && <p className={` ${message.seen  ? 'text-green-300' : 'text-gray-300'} text-[10px] p-1  `}>{message?.seen  ? <IoCheckmarkDoneSharp size={15} />: <IoMdCheckmark size={15} />}</p> }
                    </div>
                    
                </div>
                

            </div>

        </>
    )
}

export default MessageCart
