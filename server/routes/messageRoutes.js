import express from 'express'
import { deleteMessage, getMessages, getSidebarUser, markMessagesAsSeen, sendMessages } from '../controllers/messageControllers.js';
import { ProtectRoutes } from '../middleware/auth.js';


const messageRouter = express.Router()

messageRouter.get('/getusers',ProtectRoutes,getSidebarUser)
messageRouter.get('/:id',ProtectRoutes,getMessages)
messageRouter.put('/mark/:id',ProtectRoutes,markMessagesAsSeen)
messageRouter.post('/send/:id',ProtectRoutes,sendMessages)
messageRouter.delete('/delete/:id',ProtectRoutes,deleteMessage)




export default messageRouter;
