import { Navigate, Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import LoginPage from "./pages/LoginPage"
import ProfilePage from "./pages/ProfilePage"
import Signup from "./pages/Signup"
import {Toaster} from 'react-hot-toast'
import { useContext } from "react"
import { AuthContext, AuthProvider } from "../context/AuthContext.jsx"


function App() {
  
const {authUser} = useContext(AuthContext)

  return (
    <>
      <div className={` bg-no-repeat bg-cover bg-center w-full h-screen `}  style={{
    backgroundImage: `url(${authUser?.theme || 'bg-4.jpg'})`
  }}>
        <Toaster/>

        <Routes>
 
          <Route path="/" element = { authUser ? <HomePage/> : <Navigate to={'/login'}/>} />
          <Route path="/login" element = {!authUser ? <LoginPage/> : <Navigate to={'/'}/>}/>
          <Route path="/signup" element = { !authUser ? <Signup/> : <Navigate to={'/'}/>} />
          <Route path="/profile" element = { authUser ? <ProfilePage/> : <Navigate to={'/login'}/> } />
        
        </Routes>

        
      </div>
     
    </>
  )
}

export default App
