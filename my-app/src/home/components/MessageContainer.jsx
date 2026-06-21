import React, { useEffect, useState,useRef  } from 'react'
import userConversation from '../../Zustans/useConversation';
import { FaPhoneAlt, FaVideo } from "react-icons/fa";
import { useAuth } from '../../context/AuthContext';
import { TiMessages } from "react-icons/ti";
import { IoArrowBackSharp, IoSend } from 'react-icons/io5';
import axios from 'axios';
import { useSocketContext } from '../../context/SocketContext';
import notify from '../../assets/sound/notification.mp3';

const MessageContainer = ({ onBackUser }) => {
    const { messages, selectedConversation, setMessage, setSelectedConversation } = userConversation();
    const {socket} = useSocketContext();
    const { authUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [sending , setSending] = useState(false);
    const [sendData , setSnedData] = useState("")
    const lastMessageRef = useRef();
    const [incomingCall, setIncomingCall] =
useState(null);
useEffect(() => {

  socket?.on("incoming-call", (data) => {

    setIncomingCall(data);

  });

  return () =>
    socket?.off("incoming-call");

}, [socket]);
    useEffect(() => {

  socket?.on("newMessage", (newMessage) => {

    // Only update current opened chat
    if (
      selectedConversation &&
      selectedConversation._id === newMessage.senderId
    ) {

      const sound = new Audio(notify);
      sound.play();

      setMessage((prev) => [...prev, newMessage]);
    }

  });

  return () => socket?.off("newMessage");

}, [socket, selectedConversation, setMessage]);

    useEffect(()=>{
        setTimeout(()=>{
            lastMessageRef?.current?.scrollIntoView({behavior:"smooth"})
        },100)
    },[messages])

    useEffect(() => {
        const getMessages = async () => {
            setLoading(true);
            try {
                const get = await axios.get(`/api/message/${selectedConversation?._id}`);
                const data = await get.data;
                if (data.success === false) {
                    setLoading(false);
                    console.log(data.message);
                }
                setLoading(false);
                setMessage(data);
            } catch (error) {
                setLoading(false);
                console.log(error);

            }
        }

        if (selectedConversation?._id) getMessages();
    }, [selectedConversation?._id, setMessage])
    console.log(messages);

    const handelMessages=(e)=>{
        setSnedData(e.target.value)
      }

    const handelSubmit=async(e)=>{
        e.preventDefault();
        setSending(true);
        try {
            const res =await axios.post(`/api/message/send/${selectedConversation?._id}`,{messages:sendData});
            const data = await res.data;
            if (data.success === false) {
                setSending(false);
                console.log(data.message);
            }
            setSending(false);
            setSnedData('')
            setMessage([...messages,data])
        } catch (error) {
            setSending(false);
            console.log(error);
        }
    }
     

    const startVideoCall = () => {
       console.log("VIDEO CALL BUTTON CLICKED");

  console.log("Socket:", socket);

  console.log("Selected User:", selectedConversation);

  socket.emit("call-user", {

    receiverId: selectedConversation._id,

    callerId: authUser._id,

    callerName: authUser.username,

  });

  alert(
    `Calling ${selectedConversation.username}`
  );

};



    return (
        <div className='md:min-w-[500px] h-[99%] flex flex-col py-2'>
        {selectedConversation === null ? (
          <div className='flex items-center justify-center w-full h-full'>
            <div className='px-4 text-center text-2xl text-gray-950 font-semibold 
            flex flex-col items-center gap-2'>
              <p className='text-2xl'>Welcome!!👋 {authUser.username}😉</p>
              <p className="text-lg">Select a chat to start messaging</p>
              <TiMessages className='text-6xl text-center' />
            </div>
          </div>
        ) : (
          <>
            <div className='flex justify-between gap-1 bg-sky-600 md:px-2 rounded-lg h-10 md:h-12'>
              <div className='flex gap-2 md:justify-between items-center w-full'>
                <div className='md:hidden ml-1 self-center'>
                  <button onClick={() => onBackUser(true)} className='bg-white rounded-full px-2 py-1
                   self-center'>
                    <IoArrowBackSharp size={25} />
                  </button>
                </div>
<div className='flex justify-between items-center w-full mr-2'>

  <div className='flex gap-2 items-center'>
    <img
      className='rounded-full w-6 h-6 md:w-10 md:h-10 cursor-pointer'
      src={`http://localhost:5002${selectedConversation?.profilepic}`}
    />

    <span className='text-gray-950 text-sm md:text-xl font-bold'>
      {selectedConversation?.username}
    </span>
  </div>

  <div className='flex gap-4 items-center text-white'>

    <button
      onClick={() =>
        alert(`Audio call to ${selectedConversation?.username}`)
      }
    >
      <FaPhoneAlt size={20} />
    </button>

    <button
     onClick={startVideoCall}
    >
      <FaVideo size={20} />
    </button>

  </div>

</div>
              </div>
            </div>
      
            <div className='flex-1 overflow-auto'>
              {loading && (
                <div className="flex w-full h-full flex-col items-center justify-center 
                gap-4 bg-transparent">
                  <div className="loading loading-spinner"></div>
                </div>
              )}
              {!loading && messages?.length === 0 && (
                <p className='text-center text-white items-center'>Send a message to 
                start Conversation</p>
              )}
              {!loading && messages?.length > 0 && messages?.map((message) => (
                <div className='text-white' key={message?._id} ref={lastMessageRef}>
                  <div className={`chat ${message.senderId === authUser._id ? 'chat-end' : 'chat-start'}`}>
                    <div className='chat-image avatar'></div>
                    <div className={`chat-bubble ${message.senderId === authUser._id ? 'bg-sky-600' : ''

                    }`}>
                      {message?.message}
                    </div>
                    <div className="chat-footer text-[10px] opacity-80">
                      {new Date(message?.createdAt).toLocaleDateString('en-IN')}
                      {new Date(message?.createdAt).toLocaleTimeString('en-IN', { hour: 'numeric', minute:
                         'numeric' })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handelSubmit} className='rounded-full text-black'>
            <div className='w-full rounded-full flex items-center bg-white'>
              <input value={sendData} onChange={handelMessages} required id='message' type='text' 
              className='w-full bg-transparent outline-none px-4 rounded-full'/>
              <button type='submit'>
                {sending ? <div className='loading loading-spinner'></div>:
                <IoSend size={25}
                className='text-sky-700 cursor-pointer rounded-full bg-gray-800 w-10 h-auto p-1'/>
                }
              </button>
            </div>
            </form>
          </>
        )}
        {incomingCall && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">

    <div className="bg-white p-5 rounded-lg text-black">

      <h2 className="text-xl font-bold">
        Incoming Call
      </h2>

      <p className="mt-2">
        {incomingCall.callerName}
      </p>

      <button
        className="bg-green-500 text-white px-4 py-2 rounded mt-3"
      >
        Accept
      </button>

    </div>

  </div>
)}
      </div>
    )
}

export default MessageContainer