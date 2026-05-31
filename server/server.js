import express from 'express'
import cors from 'cors'
import "dotenv/config"
import http from 'http'
import { connectDB } from './lib/db.js'
import userRouter from './routes/UserRoutes.js'
import messageRouter from './routes/messageRoutes.js'
import { Server } from 'socket.io'
import User from './models/User.js'



const app = express()
const server = http.createServer(app)


// Allowed origins
const allowedOrigins = [
  "http://localhost:5173",
  "https://mern-chat-app-alpha-liard.vercel.app"
];

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (like Postman, curl)
    if(!origin) return callback(null, true);
    if(allowedOrigins.indexOf(origin) === -1) {
      const msg = "The CORS policy for this site does not allow access from the specified Origin.";
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization", "token"],
  credentials: true
}));

// Socket.IO CORS
export const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  },
  transports: ["websocket", "polling"]
});

//store online users
export const userSocketMap = {} // {userId:socketId}

//socket.io connection handler
io.on('connection', (socket) => {
    const userId = socket.handshake.query.UserId  ;
    console.log('user connected:', userId);
    if (userId) { userSocketMap[userId] = socket.id }

    //emit all online users
    io.emit('getOnlineUsers', Object.keys(userSocketMap))
    socket.on('disconnect', () => {
        console.log('User Disconnected:', userId);
        delete userSocketMap[userId]
        io.emit('getOnlineUsers', Object.keys(userSocketMap))
        console.log("UserSocketMap:", userSocketMap);
    })

})



// Auto delete unverified users older than 10 minutes
setInterval(async () => {
    const tenMinutesAgo = new Date(Date.now() - 10*20 * 1000);
    await User.deleteMany({
        isVerified: false,
        createdAt: { $lt: tenMinutesAgo }
    });
    
}, 10*60 * 1000); 





app.use(express.json({ limit: '4mb' }))



//middlewares
app.use('/api/status', (req, res) => { res.send('Server Is Live') })

app.use('/api/auth', userRouter)
app.use('/api/messages', messageRouter)

//connected Database
await connectDB()

if(process.env.NODE_ENV !=='production'){
const PORT = process.env.PORT || 5000
server.listen(PORT, () => {
    console.log(`server is running at http://localhost:${PORT}/api/status`)
})
}

//Export server for Vercel
export default server