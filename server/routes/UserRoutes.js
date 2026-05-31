import express from 'express'
import { CheckAuth, LogIn, SignUp, UpdateUserProile, verifyOtp } from '../controllers/userControllers.js'
import { ProtectRoutes } from '../middleware/auth.js'

const userRouter = express.Router()

userRouter.post('/signup',SignUp)
userRouter.post('/verify-otp', verifyOtp)
userRouter.post('/login',LogIn)
userRouter.put('/update-profile',ProtectRoutes, UpdateUserProile)
userRouter.get('/check', ProtectRoutes, CheckAuth)

export default userRouter;