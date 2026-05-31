# ChatMERN - Real-Time Chat Application

## Live Demo

🔗 Live Application: https://mern-chat-app-alpha-liard.vercel.app/login

## Overview

ChatMERN is a full-stack real-time messaging application built using the MERN stack and Socket.IO. The platform enables users to communicate instantly through a responsive chat interface while ensuring reliable message delivery and persistent conversation storage.

The project demonstrates real-time communication, backend API development, database management, authentication, and scalable application architecture.

---

## Features

### User Features

* User registration and login
* Secure authentication and authorization
* Real-time one-to-one messaging
* Instant message delivery using Socket.IO
* Persistent chat history
* Responsive UI for desktop and mobile devices
* Online/offline user status

### Technical Features

* RESTful API architecture
* Real-time bidirectional communication
* MongoDB-based data persistence
* JWT authentication
* Protected routes and middleware
* Error handling and validation
* Scalable client-server architecture

---

## Tech Stack

### Frontend

* React.js
* CSS / Tailwind CSS (if used)
* Axios
* Socket.IO Client

### Backend

* Node.js
* Express.js
* Socket.IO
* JWT Authentication

### Database

* MongoDB
* Mongoose

---

## System Architecture

User → React Frontend → Express API → MongoDB

User ↔ Socket.IO ↔ Node.js Server ↔ MongoDB

---

## Installation

### Clone Repository

```bash
git clone https://github.com/ajayrajak3172004/ChatMern---a-real-time-chat-application
cd ChatMERN
```

### Install Backend Dependencies

```bash
cd server
npm install
```

### Install Frontend Dependencies

```bash
cd client
npm install
```

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:3000
```

### Run Backend

```bash
npm run server
```

### Run Frontend

```bash
npm start
```

---

## Usage

1. Create a new account or log in.
2. Select a user from the chat list.
3. Send and receive messages in real time.
4. Messages are automatically stored in MongoDB.
5. Users can continue conversations after logging in again.

---

## Challenges Faced

* Managing real-time synchronization between connected users.
* Preventing duplicate message rendering.
* Handling Socket.IO connection and disconnection events.
* Ensuring reliable message delivery across multiple sessions.

---

## Key Learnings

* Real-time communication with Socket.IO.
* Scalable REST API development using Express.js.
* Authentication using JWT.
* MongoDB schema design and data modeling.
* Client-server event-driven architecture.

---

## Future Improvements

* Group chat functionality
* Message reactions and replies
* Read receipts
* Voice and video calling
* End-to-end encryption

---

## Links

- Live Demo: https://mern-chat-app-alpha-liard.vercel.app/login
- GitHub Repository: https://github.com/ajayrajak3172004/ChatMern---a-real-time-chat-application
## Author

Ajay Rajak

B.Tech Mathematics and Computing Engineering

Madhav Institute of Technology and Science (MITS), Gwalior
