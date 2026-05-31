import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import toast from "react-hot-toast";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const [messages, setMessages] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUSer] = useState(null);
    const [unseenMessages, setUnseenMessages] = useState({});
    const [isloadingMsg,setIslaodMsg] = useState(false)
    const [isUsersLoading,setisUserLoading] = useState(false)

    const { socket, axios, authUser } = useContext(AuthContext);

    // Function to get all users (i.e., side bars users)
    const getAllUsers = async () => {
        try {
            setisUserLoading(true)
            const { data } = await axios.get('/api/messages/getusers');

            if (data.success) {
                setUsers(data.users);
                setUnseenMessages(data.unseenMessages || {});
                setisUserLoading(false)
            }

        } catch (error) {
            toast.error(error.message);
        }
    };

    // Function to get all messages of selected user
    const getMessages = async (userId) => {
        try {
            setIslaodMsg(true)
            const { data } = await axios.get(`/api/messages/${userId}`);
            if (data.success) {
                 
                setMessages(data.messages);
                setUnseenMessages(prev => {
                    const newUnseen = { ...prev };
                    if (newUnseen[userId]) {
                        delete newUnseen[userId];
                    }
                    return newUnseen;
                });
                setIslaodMsg(false)
            }

        } catch (error) {
            toast.error(error.message);
        }
    };

    // Function to send messages to the selected user
   
    const sendMessage = async (messageData) => {
       
        if (!selectedUser) return;
        try {
            const tempId = Date.now() + Math.random();
            setMessages(prev => [
                ...prev,
                { ...messageData, tempId, senderId: authUser?._id, receiverId: selectedUser._id, seen: false }
            ]);
            const { data } = await axios.post(`/api/messages/send/${selectedUser._id}`, messageData);
            if (data.success) {
                setMessages(prev =>
                    prev.map(msg => msg.tempId === tempId ? data.newMessage : msg)
                );
            }
        } catch (err) {
            toast.error(err.message);
            setMessages(prev => prev.filter(msg => msg.tempId !== tempId));
        }
    };

    // Function to subscribe to new messages (as Receiver)
    const subscribeToNewMessages = () => {
        if (!socket) return;
        socket.off("newMessage");
        socket.on("newMessage", async (newMessage) => {
            const isSelectedChat = 
                selectedUser &&
                (newMessage.senderId === selectedUser._id || newMessage.receiverId === selectedUser._id);

            if (isSelectedChat) {
                setMessages(prev => {
                    const exists = prev.some(m => m._id === newMessage._id);
                    if (exists) return prev; 
                    return [...prev, newMessage];
                });

                try {
                    // Mark as seen on the server
                    await axios.put(`/api/messages/mark/${newMessage._id}`);

                    // Update local state (Receiver side)
                    setMessages(prev => prev.map(msg => 
                        msg._id === newMessage._id ? { ...msg, seen: true } : msg
                    ));

                } catch (err) {
                    console.error("Seen update error:", err.message);
                }

                setUnseenMessages(prev => { // Clear unseen count
                    const newUnseen = { ...prev };
                    if (newUnseen[newMessage.senderId]) {
                        delete newUnseen[newMessage.senderId];
                    }
                    return newUnseen;
                });
            } else {
                setUnseenMessages((prev) => ({ // Update unseen count
                    ...prev,
                    [newMessage.senderId]: (prev[newMessage.senderId] || 0) + 1,
                }));
            }
        });
    };
    
   

// Function to subscribe to seen updates (as Sender)
const subscribeToSeenUpdates = () => {
    if (!socket) return;
    
    // Individual message seen (used by the /mark/:id API)
    socket.off("messageSeen");
    socket.on("messageSeen", ({ messageId, seenBy }) => {
       
        setMessages(prev => 
            prev.map(msg => 
                (msg._id === messageId || msg._id.toString() === messageId) 
                    ? { ...msg, seen: true } 
                    : msg
            )
        );
    });

    //  Bulk messages seen (used by the getMessages API)
    socket.off("messagesSeenBulk");
    socket.on("messagesSeenBulk", ({ messageIds, seenBy }) => {
        
        
        if (selectedUser && selectedUser._id === seenBy) {
            setMessages(prev => 
                prev.map(msg => {
                    
                    const isIdInBulkList = messageIds.includes(msg._id.toString());
                    return isIdInBulkList ? { ...msg, seen: true } : msg;
                })
            );
        }
    });
};

// Function to unsubscribe all
const unsubscribeAll = () => {
    if (socket) {
        socket.off('newMessage');
        socket.off('messageSeen');
        socket.off('messagesSeenBulk'); // 🔥 NEW cleanup
    }
};

useEffect(() => {
    subscribeToNewMessages();
    subscribeToSeenUpdates(); 
    return () => unsubscribeAll();
}, [socket, selectedUser]); 



// delete message

const deleteMessage = async (messageId) => {
    try {
        
        const { data } = await axios.delete(`/api/messages/delete/${messageId}`);

        if (data.success) {
            
            setMessages(prevMessages => 
                prevMessages.filter(msg => msg._id.toString() !== messageId)
            );
            toast.success("Message deleted!");
            
            
        }
        
    } catch (error) {
        console.error("Error deleting message:", error);
        toast.error("Failed to delete message.");
    }
};

// Function to subscribe to delete updates 
const subscribeToDeleteUpdates = () => {
    if (!socket) return;
    
    socket.off("messageDeleted"); 
    socket.on("messageDeleted", ({ messageId, authUser }) => {
        
        
        setMessages(prev => 
            
            prev.filter(msg => msg._id.toString() !== messageId)
        );
    });
};


useEffect(() => {

    subscribeToDeleteUpdates();
    return () => {
        
        if (socket) socket.off('messageDeleted'); 
    };
}, [socket, selectedUser]); 



    const value = {
        users, 
        messages, 
        sendMessage, 
        unseenMessages, 
        setUnseenMessages, 
        selectedUser, 
        setSelectedUSer, 
        getAllUsers, 
        getMessages,
        isloadingMsg,
        isUsersLoading,
        deleteMessage
    };

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
};