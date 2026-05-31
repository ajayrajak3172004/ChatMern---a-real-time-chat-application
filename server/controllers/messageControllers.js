import cloudinary from "../lib/cloudinary.js";
import Message from "../models/Message.js";
import User from "../models/User.js";
import { io, userSocketMap } from "../server.js"; 



//function to get all users for the sidebar
export const getSidebarUser = async (req, res) => {
    try {
        const userId = req.user._id;
        const filteredUsers = await User.find({ _id: { $ne: userId } }).select("-password");

        const unseenMessages = {};

        const promises = filteredUsers.map(async (user) => {
           
            const messages = await Message.find({ senderId: user._id, receiverId: userId, seen: false });
            if (messages.length > 0) {
                unseenMessages[user._id] = messages.length;
            }
        });

        await Promise.all(promises);

        res.json({ success: true, users: filteredUsers, unseenMessages });

    } catch (error) {
        console.error(error.message); 
        res.status(500).json({ success: false, message: error.message });
    }
};



//function to get the messages of selected user

export const getMessages = async (req, res) => {
    try {
        const { id: selectedUserId } = req.params; 
        const myId = req.user._id;                 
        
        // 1. Fetch messages
        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: selectedUserId },
                { senderId: selectedUserId, receiverId: myId }
            ]
        }).sort({ createdAt: 1 });

        // 2.  Mark ALL UNSEEN messages 
        const unseenMessagesToMark = await Message.find(
            { senderId: selectedUserId, receiverId: myId, seen: false },
            '_id senderId receiverId' 
        ).lean();

        if (unseenMessagesToMark.length > 0) {
            
           
            await Message.updateMany(
                { _id: { $in: unseenMessagesToMark.map(msg => msg._id) } }, 
                { seen: true }
            );

           
            const senderId = selectedUserId.toString();
            const senderSocketId = userSocketMap[senderId];

            if (senderSocketId) {
                
                io.to(senderSocketId).emit("messagesSeenBulk", { 
                    messageIds: unseenMessagesToMark.map(msg => msg._id.toString()),
                    seenBy: myId.toString()
                });
            }
        }

        res.json({ success: true, messages });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};



//function to mark messages as seen (Used by client when receiving a message)
export const markMessagesAsSeen = async (req, res) => {
    try {
        const { id: messageId } = req.params;
        const receiverId = req.user._id; 

        
        const updatedMessage = await Message.findByIdAndUpdate(
            messageId, 
            { seen: true },
            { new: true } 
        ).lean(); 

        if (updatedMessage) {
            const senderId = updatedMessage.senderId.toString();
            const senderSocketId = userSocketMap[senderId];

           
            if (senderSocketId) {
               
                io.to(senderSocketId).emit("messageSeen", { 
                    messageId: updatedMessage._id.toString(), // Message ID
                    seenBy: receiverId.toString() // ID of the user who saw the message
                });
            }
        }

        res.json({ success: true });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};


//function to send messages
export const sendMessages = async (req, res) => {
    try {
        const { text, image } = req.body;
        const senderId = req.user._id;
        const receiverId = req.params.id;

        let imageUrl = null;

        if (image) {
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        }

       
        const newMessage = await Message.create({
            senderId,
            receiverId,
            text,
            image: imageUrl 
        });

        const receiverSocketId = userSocketMap[receiverId];
       

      
        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }
        
       
        res.status(201).json({ success: true, newMessage });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};


// File: messageController.js (Modified deleteMessage function)

export const deleteMessage = async (req, res) => {
    try {
        const { id: messageId } = req.params;
        const currentUserId = req.user._id; // जो यूजर डिलीट करने की कोशिश कर रहा है

       
        const messageToDelete = await Message.findById(messageId).lean();

        if (!messageToDelete) {
            return res.status(404).json({ success: false, message: 'Message not found.' });
        }

       
        if (messageToDelete.senderId.toString() !== currentUserId.toString()) {
            return res.status(403).json({ success: false, message: 'You are not authorized to delete this message.' });
        }

        
        const deletedMessage = await Message.findByIdAndDelete(messageId);

        if (deletedMessage) {
            
            const senderId = deletedMessage.senderId.toString();
            const receiverId = deletedMessage.receiverId.toString();

           
            const targetUsers = [senderId, receiverId]; // Sender और Receiver

            targetUsers.forEach(userId => {
                const userSocketId = userSocketMap[userId];
                
                if (userSocketId) {
                   
                    io.to(userSocketId).emit("messageDeleted", { 
                        messageId: messageId, // वह ID जिसे डिलीट करना है
                        deletedBy: currentUserId.toString()
                    });
                }
            });
        }

        res.json({ success: true, message: 'Message deleted successfully.' });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};