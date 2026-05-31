import React, { useContext, useState } from 'react'
import { IoMdArrowBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { BiSolidImageAdd } from "react-icons/bi";
import { AuthContext } from '../../context/AuthContext';
import LoadingUpdate from '../components/LoadingUpdate';
import Picker from 'emoji-picker-react';
import { MdOutlineEmojiEmotions } from "react-icons/md";

const ProfilePage = () => {

    const [isEdit, setisEdit] = useState(false)
    const { authUser, UpdateProfile, isUpdate } = useContext(AuthContext)

    const [preview, setPreview] = useState(null);

    const [updateData, setUpdateData] = useState({
        fullName: authUser.fullName,
        bio: authUser.bio,
        profilePicURL: authUser.profilePic || null,
        theme: authUser.theme || "/themes/theme1.jpg"
    });

    const [selectedFile, setSelectedFile] = useState(null);


    const [showEmojiPicker, setShowEmojiPicker] = useState(true);

    const themes = [
        "/bg-2.jpeg",
        "/bg-3.jpg",
        "/bg-4.jpg",
        "/bg-5.avif",
        "/bg-6.jpg",
    ];

    const navigate = useNavigate();

    const handleChange = (e) => {
        
        setUpdateData({
            ...updateData,
            [e.target.name]: e.target.value
        });
    };

    const handleFileChange = (e) => {
       
        const file = e.target.files[0];
        setSelectedFile(file);

        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const handleSubmitForm = async (e) => {
        e.preventDefault();
        setShowEmojiPicker(false)
        if (isUpdate) return;
           
        if (!isEdit) {
            setisEdit(true);
            return;
        }

        if (!selectedFile) {
            await UpdateProfile({
                fullName: updateData.fullName,
                bio: updateData.bio,
                theme: updateData.theme
            });
            navigate('/');
            return;
        }

        const reader = new FileReader();
        reader.readAsDataURL(selectedFile);
        reader.onload = async () => {
            const base64Image = reader.result;

            await UpdateProfile({
                profilePic: base64Image,
                fullName: updateData.fullName,
                bio: updateData.bio,
                theme: updateData.theme
            });

            navigate('/');
        };

        setisEdit(false);
    };

    const handleCancel = () => {
        if (isUpdate) return;
        setShowEmojiPicker(true)
        setisEdit(false);
        setPreview(null);
        setSelectedFile(null);

        setUpdateData({
            fullName: authUser.fullName,
            bio: authUser.bio,
            profilePicURL: authUser.profilePic || null,
            theme: authUser.theme
        });
    };






  const handleEmojiClick = (emojiObject) => {
    
    setUpdateData((prevData) => ({
        ...prevData, 
       
        bio: (prevData.bio || "") + emojiObject.emoji
    }));
};


    return (
        <>
            <div
               
                className="w-full min-h-screen  md:flex items-start justify-center gap-6 p-6 text-white"
                style={{
                    backgroundImage: `url(${updateData.theme})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            >

                {/* Left side — profile card */}
                <div className="relative w-full max-w-md bg-black/40 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/10 ">

                    <IoMdArrowBack onClick={() => navigate('/')} className='cursor-pointer' size={30} />

                    {isUpdate && <LoadingUpdate />}

                    {/* Profile Photo */}
                    <div className="flex flex-col items-center ">
                        <div className="h-28 w-28 rounded-full overflow-hidden border-4 border-purple-800 shadow-md ">
                            <img
                                src={preview || authUser?.profilePic || '/profile.jpg'}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {isEdit &&
                            <div className='flex justify-end ml-20'>
                                <input type='file' id='pic' hidden onChange={handleFileChange} />
                                <label onClick={()=>setShowEmojiPicker(false)} htmlFor='pic' className='cursor-pointer'><BiSolidImageAdd size={30} /></label>
                            </div>
                        }

                        <h2 className="text-2xl font-semibold mt-4">{authUser?.fullName}</h2>
                        <p className="text-gray-300 text-sm mt-1">{authUser?.email}</p>
                    </div>

                    <div className="my-6 border-b border-white/10"></div>

                    {/* Full Name */}
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            {!isEdit ?
                                (<>
                                    <p className="text-gray-400">Full Name</p>
                                    <p className="font-medium text-gray-200">{authUser?.fullName}</p>
                                </>)
                                :
                                <div className="flex flex-col w-full">
                                    <label className="text-sm mb-1">Enter Your Name</label>
                                    <input
                                        className="p-2 rounded-lg bg-white/10 border border-white/20 outline-none"
                                        value={updateData.fullName}
                                        name='fullName'
                                        onChange={handleChange}
                                        maxLength={25}
                                        onClick={()=>setShowEmojiPicker(false)}
                                        required
                                    />
                                </div>
                            }
                        </div>

                        {/* Email */}
                        <div className="flex justify-between">
                            <p className="text-gray-400">Email</p>
                            <p className="font-medium text-gray-200">{authUser?.email}</p>
                        </div>

                        {/* Status */}
                        <div className="flex justify-between">
                            <p className="text-gray-400">Account Status</p>
                            <p className="font-medium text-green-400">Active</p>
                        </div>
                    </div>

                    <div className="my-2 border-b border-white/10"></div>

                    {/* Bio */}
                    <div>
                        {!isEdit ?
                            (<>
                                <p className="text-gray-400 mb-1">Bio</p>
                                <p className="text-sm text-gray-200 bg-white/10 p-3 rounded-xl">
                                    {authUser?.bio || `Hii, I am ${authUser?.fullName}`}
                                </p>
                            </>)
                            :
                            <div className="flex flex-col">
                                <label className="text-sm mb-1">Bio</label>
                                <textarea
                                    className="p-2 rounded-lg bg-white/10 border border-white/20 outline-none"
                                    value={updateData.bio}
                                    name='bio'
                                    onChange={handleChange}
                                    maxLength={120}
                                    required
                                />
                                <div className='flex p-2 justify-between'>
                                   <p className='text-[12px] mt-2'>{updateData.bio.length + '/120'}</p>
                                 <MdOutlineEmojiEmotions
                                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                                    size={20}
                                    className={`cursor-pointer ${showEmojiPicker ? 'text-green-400':''} hover:text-green-400`}
                                />
                                </div>
                               
                                {showEmojiPicker && (
                                    <div className="absolute bottom-[250px] left-0 z-50">

                                        <Picker
                                            onEmojiClick={handleEmojiClick}
                                            searchDisabled={false}
                                            skinTonesDisabled={false}
                                            theme="dark"

                                        />
                                    </div>
                                )}
                            </div>

                        }
                    </div>

                    {/* Save/cancel button*/}
                    {!isEdit ? (
                        <button
                            onClick={handleSubmitForm}
                            className="mt-6 cursor-pointer w-full bg-blue-500 hover:bg-blue-600 rounded-xl py-3 font-semibold">
                            Edit Profile
                        </button>
                    ) : (
                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={handleSubmitForm}
                                className="flex-1 cursor-pointer bg-blue-600 hover:bg-blue-700 p-3 rounded-xl font-semibold">
                                Save
                            </button>

                            <button
                                onClick={handleCancel}
                                className="flex-1 cursor-pointer bg-red-600 hover:bg-red-700 p-3 rounded-xl font-semibold">
                                Cancel
                            </button>
                        </div>
                    )}

                </div>

                {/* Right side theme selection */}
                {isEdit && (
                    <><p className='font-bold mt-2 md:hidden'>Select Theme</p>
                        <div className="flex  md:flex-col gap-4  py-2">
                            <p className='font-bold mt-2 hidden md:block'>Select Theme</p>
                            {themes.map((img, index) => (
                                <div
                                    key={index}
                                    onClick={() => setUpdateData({ ...updateData, theme: img })}
                                    className={`cursor-pointer w-20 h-16  sm:w-28  md:w-36 md:h-20 rounded-xl overflow-hidden border-4 transition 
                                ${updateData.theme === img ? "border-[1px] border-blue-500" : "border-transparent"}`}
                                >
                                    <img src={img} className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                    </>
                )}

            </div>
        </>
    )
}

export default ProfilePage;
