import { createContext, useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';

const backendURL = import.meta.env.VITE_BACKENT_URL;
axios.defaults.baseURL = backendURL;

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(localStorage.getItem('token'));
    const [authUser, setAuthUser] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [socket, setSocket] = useState(null);

    const [otpSection, setOtpSection] = useState(false);  
    const [verifyEmail, setVerifyEmail] = useState("");   
    const [verifyPassword, setVerifyPassword] = useState("");
    const [isUpdate,setIsUpdate] = useState(false)
    


    //  CHECK AUTH
  
    const checkAuth = async () => {
        try {
            const { data } = await axios.get("/api/auth/check");

            if (data.success) {
                setAuthUser(data.user);
                connectSocket(data.user);
            }
        } catch (err) {
            console.log(err);
        }
    };


    
    //   SignUp / LogIn (STATE = signup/login)
   
    const Login = async (state, credentials) => {
        try {
            const { data } = await axios.post(`/api/auth/${state}`, credentials);
            
            if (data.success) {
               
                if (state === "signup") {
                    setOtpSection(true);
                    setVerifyEmail(credentials.email);
                    setVerifyPassword(credentials.password)
                    toast.success("OTP sent to your email");

                    return; 
                }

               
                if (state === 'login') {
                    if (!data?.user?.isVerified) {
                        setOtpSection(true);
                        setVerifyEmail(credentials.email);
                        setVerifyPassword(credentials.password)
                        return
                    }
                }
                setAuthUser(data.user);

                axios.defaults.headers.common["token"] = data.token;
                setToken(data.token);
                localStorage.setItem("token", data.token);

                connectSocket(data.user);

                toast.success(data.message);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };


    
    // VERIFY OTP
   
    const verifyOtp = async ({ otp }) => {
        // console.log(otp)
        try {
            const res = await axios.post("/api/auth/verify-otp", {
                email: verifyEmail,
                otp
            });

            if (!res.data.success) {
                toast.error(res.data.message || "Invalid OTP");
                return;
            }

            toast.success("Email Verified Successfully ✔");

           
               const { data } = await axios.post(`/api/auth/login`, {email:verifyEmail,password:verifyPassword});

            if (data.success) {
                
               
                setAuthUser(data.user);

                axios.defaults.headers.common["token"] = data.token;
                setToken(data.token);
                localStorage.setItem("token", data.token);

                connectSocket(data.user);

                toast.success(data.message);
            } else {
                toast.error(data.message);
            }

        } catch (err) {
            console.log(err);
            toast.error("OTP verification failed");
        }
    };


   
    //  LOGOUT
  
    const Logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setAuthUser(null);
        setOnlineUsers([]);

        axios.defaults.headers.common["token"] = null;

        if (socket) socket.disconnect();
        setSocket(null);

        toast.success("Logout Successfully");
    };


  
    // UPDATE PROFILE
  
    const UpdateProfile = async (body) => {
        try {
            setIsUpdate(true)
            const { data } = await axios.put("/api/auth/update-profile", body);

            if (data.success) {
                setAuthUser(data.user);
                toast.success(data.message);
                setIsUpdate(false)
            }
        } catch (error) {
             setIsUpdate(false)
            toast.error(error.message);
        }
    };


   
    // CONNECT SOCKET
   
    const connectSocket = (userData) => {
        if (!userData || socket?.connected) return;

        const newSocket = io(backendURL, {
            withCredentials: true,
            transports: ["websocket"],
            query: { UserId: userData._id },
        });

        setSocket(newSocket);

        newSocket.on("getOnlineUsers", (ids) => {
            setOnlineUsers(ids);
        });
    };


   
    // Auto Login If Token Exist
    
    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        if (storedToken) {
            setToken(storedToken);
            axios.defaults.headers.common["token"] = storedToken;
            checkAuth();
        }
    }, []);


   
    // CONTEXT VALUE
 
    const value = {
        axios,
        authUser,
        Login,
        Logout,
        UpdateProfile,
        onlineUsers,
        socket,
        otpSection,
        verifyOtp,
        isUpdate

    };


    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
