import React, { useContext } from 'react'
import { IoChatboxEllipses } from "react-icons/io5";
import { IoInformationCircleOutline } from "react-icons/io5";
import { BsFillSendFill } from "react-icons/bs";
import MessageCart from './MessageCart';
import { IoMdArrowBack } from "react-icons/io";
import { BsFillImageFill } from "react-icons/bs";
import { ChatContext } from '../../context/ChatContext';
import { AuthContext } from '../../context/AuthContext';
import { useState } from 'react';
import { useEffect } from 'react';
import { useRef } from 'react';
import InfoSection from './InfoSection';
import LoadingMessage from './LoadingMessage';
import Picker from 'emoji-picker-react';
import { MdOutlineEmojiEmotions } from "react-icons/md";
import { TiDelete } from "react-icons/ti";
import { motion } from "framer-motion";

const ChatContainer = () => {

    const { onlineUsers } = useContext(AuthContext)
    const { selectedUser, setSelectedUSer, messages, sendMessage, getMessages, isloadingMsg } = useContext(ChatContext)
    const [preview, setPreview] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null)
    const [inputText, setInputText] = useState('')
    const [isShowInfo, setIsShowInfo] = useState(false)
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const bottomRef = useRef(null);
    const fileInputRef = useRef(null);



    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages, selectedUser]);


    useEffect(() => {
        if (selectedUser) {
            getMessages(selectedUser?._id)
        }
    }, [selectedUser])




    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return; // safety
        setSelectedFile(file);

        // Preview generate
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result); 
        };
        reader.readAsDataURL(file);
    };




    const handleSendMessage = async (e) => {
        e.preventDefault();

        const MessageSendSound = '/send.wav';

        const audio = new Audio(MessageSendSound);

        setShowEmojiPicker(false);
        if (isloadingMsg) return
        if (inputText.trim() === '' && !selectedFile) return;

        // Only Text
        if (!selectedFile) {
            await sendMessage({
                text: inputText,
                image: null
            });
            setShowEmojiPicker(false);
            setInputText('');
            audio.play().catch(error => {

                console.error("Audio play failed:", error);
            })
            return;
        }
        setPreview(null)

        // Tezt + Image or Only Image
        const reader = new FileReader();
        reader.readAsDataURL(selectedFile);

        reader.onload = async () => {
            const base64Image = reader.result; 

            await sendMessage({
                text: inputText,
                image: base64Image   
            });


            setInputText('');
            setSelectedFile(null);
            setPreview(null)
            audio.currentTime = 0;
            audio.play().catch(error => {

                console.error("Audio play failed:", error);

            });

        };
    };

    const uniqueMessages = messages.filter(
        (msg, index, self) =>
            index === self.findIndex(m =>
                m._id ? m._id === msg._id : m.tempId === msg.tempId
            )
    );




    const handleEmojiClick = (emojiObject) => {

        setInputText((prevInput) => prevInput + emojiObject.emoji);

    };


    const handleCancelImage = () => {
        setSelectedFile(null);
        setPreview(null)
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }


    const conversationTaglines = [
    {
        h1: "Your Chats, Your Control.",
        p: "Select a friend from the list to begin messaging."
    },
    {
        h1: "Ready to Connect ?",
        p: "Tap on a contact to unlock your message history."
    },
    {
        h1: "Silence Speaks Volumes (But Messages Say More).",
        p: "Choose a user now and break the quiet with a message!"
    },
    {
        h1: "Start the Conversation!",
        p: "Pick a name on the left to view or start a new thread."
    },
    {
        h1: "Messaging Awaits!",
        p: "Click any profile to access your private chat space."
    }
];

const randomIndex = Math.floor(Math.random() * conversationTaglines.length);

const tagline = conversationTaglines[randomIndex];


    return (
        selectedUser ?

            <div className={`bg-blue-400/5 w-full ${selectedUser ? 'block ' : 'lg:block hidden'}    p-4 h-full overflow-y-scroll scrollbar-hide`} >

                {/* <----------selected user--------->  */}
                <div className='flex gap-4  justify-center'>

                    <IoMdArrowBack onClick={() => setSelectedUSer(false)} className='cursor-pointer lg:hidden' size={30} />

                    <div className='h-10 w-10  rounded-full overflow-hidden flex justify-center items-center'>
                        <img src={selectedUser?.profilePic || '/profile.jpg'} alt="logo" className="w-full h-full object-cover" />
                    </div>

                    <div className='w-full px-1'>
                        <div className=' items-center flex w-full justify-between'>
                            <p>{selectedUser?.fullName}</p>
                            <IoInformationCircleOutline onClick={() => setIsShowInfo(!isShowInfo)} size={24} className='cursor-pointer' />
                        </div>
                        <p className={`${onlineUsers.includes(selectedUser._id) ? 'text-green-300' : 'text-gray-400'} text-sm`}>{onlineUsers.includes(selectedUser._id) ? 'online' : 'offline'}</p>

                    </div>




                </div>
                <hr className='my-2 text-gray-700' />

                {/* <----------chat Area--------->  */}

                {/* info section */}


                {isShowInfo && <InfoSection />}


                {!isloadingMsg ?
                    (<div className='relative flex flex-col h-[calc(100%-150px)]  xl:h-[calc(100%-120px)] overflow-y-scroll p-3 pb-6 scrollbar-hide'>


                        {uniqueMessages.map((message, index) => (
                            <MessageCart key={message?._id + index || message?.tempId || index} message={message} />
                        ))}


                        <div
                            ref={bottomRef}
                            className="absolute bottom-0 pointer-events-none"
                            style={{ height: 0 }}
                        ></div><div ref={bottomRef} className='h-0 w-full invisible'></div>


                    </div>
                    )
                    :
                    (
                        <LoadingMessage />
                    )
                }







                {/* <----------send messages input---------> */}
                <div className='relative flex gap-4 justify-between items-center '>


                    {showEmojiPicker && (
                        <div className="absolute bottom-[60px] left-0 z-50">

                            <Picker
                                onEmojiClick={handleEmojiClick}
                                searchDisabled={false}
                                skinTonesDisabled={false}
                                theme="dark"

                            />
                        </div>
                    )}

                    {/* image selection for sending */}

                    {
                        selectedFile && <div className=' gap-3 absolute w-[20%] mb-72 items-center bg-[#282142] overflow-hidden p-2 rounded-2xl'>
                            <div onClick={handleCancelImage} className='absolute top-0 z-0 cursor-pointer'>
                                <TiDelete size={30} />
                            </div>
                            <div>
                                <img src={preview} className='bg-cover rounded-2xl'></img>

                            </div>

                        </div>
                    }


                    <div className='flex gap-3 w-[90%] items-center bg-[#282142] p-2 rounded-2xl'>


                        <MdOutlineEmojiEmotions
                            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                            size={30}
                            className={`cursor-pointer ${showEmojiPicker ? 'text-green-400' : ''} hover:text-green-400`}
                        />

                        <input
                            onKeyDown={(e) => e.key === 'Enter' ? handleSendMessage(e) : null}
                            type='text'
                            placeholder='Type a message...'
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            className='w-full p-1 outline-none bg-[#282142] text-white'
                        />

                        <input type='file' accept='image/png,image/jpeg,image/jpg' id='msg_img' ref={fileInputRef} onChange={handleFileChange} hidden></input>
                        <label htmlFor='msg_img' className='cursor-pointer'><BsFillImageFill onClick={() => setShowEmojiPicker(false)} size={20} /></label>

                    </div>

                    <div onClick={handleSendMessage} className='bg-blue-300 p-2 cursor-pointer rounded-full w-10 h-10 flex justify-center items-center'>
                        <BsFillSendFill size={20} />
                    </div>
                </div>

            </div>






            :
            <>
           

<div className='flex justify-center items-center p-4'>
    
   
    <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        
    >
       
        <div className='text-purple-400 '> 
            
            <div className='flex justify-center items-center'>
                <IoChatboxEllipses size={40} />
            </div>
            
            <h1 className='text-gray-200 text-2xl font-bold'>{tagline?.h1}</h1>
            
            <p className='text-sm text-gray-400'>{tagline?.p}</p>
            
        </div>
    </motion.div>

</div>


            </>



    )
}

export default ChatContainer
