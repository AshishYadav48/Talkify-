// import React, { useState } from "react";
// import {
//   FaComments,
//   FaPhoneAlt,
//   FaCircle,
//   FaLock,
//   FaStar,
//   FaArchive,
//   FaCog,
//   FaUser,
// } from "react-icons/fa";
// import { BsThreeDots } from "react-icons/bs";
// import { MdOutlineCircle } from "react-icons/md";
// import { Badge } from "./ui/badge";

// const Status = () => {
//   const [selected, setSelected] = useState("Chats");

//   const menuItems = [
//     { label: "Chats", icon: <FaComments />, badge: 25 },
//     { label: "Calls", icon: <FaPhoneAlt />, badge: 1 },
//     { label: "Status", icon: <FaCircle color="green" />, badge: 0 },
//   ];

//   const lowerItems = [
//     { label: "Locked chats", icon: <FaLock /> },
//     { label: "Starred messages", icon: <FaStar /> },
//     { label: "Archived chats", icon: <FaArchive />, badge: 2 },
//     { label: "Settings", icon: <FaCog /> },
//     { label: "Profile", icon: <FaUser /> },
//   ];

//   return (
//     <div className="w-64 h-screen bg-gray-800 text-white shadow-md flex flex-col justify-between p-2">
//       <div>
//         <div className="flex items-center justify-between mb-4">
//           <BsThreeDots size={20} />
//         </div>
//         {menuItems.map((item) => (
//           <div
//             key={item.label}
//             onClick={() => setSelected(item.label)}
//             className={`flex items-center justify-between p-2 rounded cursor-pointer hover:bg-green-600 ${
//               selected === item.label ? "bg-blue-600" : ""
//             }`}
//           >
//             <div className="flex items-center gap-2">
//               {item.icon}
//               <span>{item.label}</span>
//             </div>
//             {item.badge > 0 && (
//               <Badge className="bg-green-600 text-white px-2 py-0.5 text-xs rounded-full">
//                 {item.badge}
//               </Badge>
//             )}
//           </div>
//         ))}

//         <div
//           onClick={() =>
//             window.open("https://chatwithai-pro.netlify.app/", "_blank")
//           }
//           className="mt-4 flex items-center gap-2 p-2 hover:bg-green-600 rounded cursor-pointer"

//           // onClick={e => e.currentTarget.style.backgroundColor = e.currentTarget.style.backgroundColor === 'green' ? 'lightcoral' : 'green'} style={{ backgroundColor: 'green'}}
//         >
//           <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-pink-500" />
//           <span>ChatWith Ai</span>
//         </div>
//       </div>

//       <div>
//         {lowerItems.map((item) => (
//           <div
//             key={item.label}
//             className="flex items-center justify-between p-2 rounded hover:bg-green-600 cursor-pointer"
//           >
//             <div className="flex items-center gap-2">
//               {item.icon}
//               <span>{item.label}</span>
//             </div>
//             {item.badge > 0 && (
//               <Badge className="bg-green-600 text-white px-2 py-0.5 text-xs rounded-full">
//                 {item.badge}
//               </Badge>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Status;

import React, { useEffect, useState, useRef } from "react";
import {
  FaComments,
  FaPhoneAlt,
  FaCircle,
  FaLock,
  FaStar,
  FaArchive,
  FaCog,
  FaUser,
} from "react-icons/fa";

import { BsThreeDots } from "react-icons/bs";
import { Badge } from "./ui/badge";
import axios from "axios";


const Status = () => {
  const [selected, setSelected] = useState("Chats");
  const [file, setFile] = useState(null);
  const [statuses, setStatuses] = useState([]);
  const [showCallScreen, setShowCallScreen] = useState(false);
  const videoRef = useRef(null);

  const menuItems = [
    { label: "Chats", icon: <FaComments />, badge: 25 },
    { label: "Calls", icon: <FaPhoneAlt />, badge: 1 },
    { label: "Status", icon: <FaCircle color="green" />, badge: 0 },
  ];

  const lowerItems = [
    { label: "Locked chats", icon: <FaLock /> },
    { label: "Starred messages", icon: <FaStar /> },
    { label: "Archived chats", icon: <FaArchive />, badge: 2 },
    { label: "Settings", icon: <FaCog /> },
    { label: "Profile", icon: <FaUser /> },
  ];

  // upload status
  const handleUpload = async () => {
    if (!file) {
      alert("Please select file");
      return;
    }

    const formData = new FormData();
    formData.append("media", file);

    try {
      await axios.post(
        "http://localhost:5002/api/status/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      alert("Status Uploaded Successfully");

      fetchStatuses();

    } catch (error) {
      console.log(error);
      alert("Upload Failed");
    }
  };

  // fetch all statuses
  const fetchStatuses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5002/api/status",
        {
          withCredentials: true,
        }
      );

      setStatuses(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStatuses();
  }, []);
  useEffect(() => {

  if(showCallScreen){

    navigator.mediaDevices
      .getUserMedia({
        video: true,
        audio: true
      })
      .then((stream)=>{

        if(videoRef.current){
          videoRef.current.srcObject = stream;
        }

      })
      .catch((err)=>{
        console.log(err);
        alert("Camera access denied");
      });

  }

}, [showCallScreen]);

  return (
    <div className="w-72 h-screen bg-gray-800 text-white shadow-md flex flex-col justify-between p-2 overflow-y-auto">

      <div>

        {/* Top */}
        <div className="flex items-center justify-between mb-4">
          <BsThreeDots size={20} />
        </div>

        {/* Menu */}
        {menuItems.map((item) => (
          <div
            key={item.label}
            onClick={() => setSelected(item.label)}
            className={`flex items-center justify-between p-2 rounded cursor-pointer hover:bg-green-600 transition-all duration-200 ${
              selected === item.label ? "bg-blue-600" : ""
            }`}
          >
            <div className="flex items-center gap-2">
              {item.icon}
              <span>{item.label}</span>
            </div>

            {item.badge > 0 && (
              <Badge className="bg-green-600 text-white px-2 py-0.5 text-xs rounded-full">
                {item.badge}
              </Badge>
            )}
          </div>
        ))}

        {/* STATUS SECTION */}
        {selected === "Status" && (
          <div className="mt-5">

            {/* Upload */}
            <div className="bg-gray-700 p-3 rounded-lg">

              <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
                className="mb-3 text-sm"
              />

              <button
                onClick={handleUpload}
                className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded w-full"
              >
                Upload Status
              </button>

            </div>

            {/* Status List */}
            <div className="mt-5 flex flex-col gap-4">

              {statuses.length === 0 ? (
                <p className="text-gray-300 text-center">
                  No Status Available
                </p>
              ) : (
                statuses.map((status) => (
                  <div
                    key={status._id}
                    className="bg-gray-700 rounded-lg p-2"
                  >

                    {/* User */}
                    <div className="flex items-center gap-2 mb-2">

                      <img
                        src={`http://localhost:5002${status.userId?.profilepic}`}
                        alt="profile"
                        className="w-10 h-10 rounded-full border-2 border-green-500 object-cover"
                        onError={(e) => {
                          e.target.src =
                            "https://cdn-icons-png.flaticon.com/512/149/149071.png";
                        }}
                      />

                      <p className="font-semibold">
                        {status.userId?.username}
                      </p>

                    </div>

                    {/* Status Image */}
                    <img
                      src={`http://localhost:5002${status.media}`}
                      alt="status"
                      className="w-full h-52 object-cover rounded-lg"
                    />

                  </div>
                ))
              )}

            </div>
          </div>
        )}
        {selected === "Calls" && (
  <div className="mt-5">
    <div className="bg-gray-700 p-4 rounded-lg">
      <h2 className="text-lg font-bold">Calls</h2>

      <button
        className="bg-green-500 px-4 py-2 rounded mt-3"
       onClick={() => setShowCallScreen(true)}
      >
        Start Call
      </button>
    </div>
    {showCallScreen && (
  <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
    <div className="bg-white text-black p-6 rounded-lg w-96">

      <h2 className="text-xl font-bold mb-4">
        Video Call
      </h2>

     <video
  ref={videoRef}
  autoPlay
  playsInline
  muted
  className="w-full h-48 rounded bg-black object-cover"
/>

      <button
        className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
        onClick={() => setShowCallScreen(false)}
      >
        End Call
      </button>

    </div>
  </div>
)}
  </div>
)}

        {/* AI */}
        <div
          onClick={() =>
            window.open(
              "https://chatwithai-pro.netlify.app/",
              "_blank"
            )
          }
          className="mt-4 flex items-center gap-2 p-2 hover:bg-green-600 rounded cursor-pointer"
        >
          <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-pink-500" />
          <span>ChatWith Ai</span>
        </div>
      </div>

      {/* Bottom */}
      <div>
        {lowerItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between p-2 rounded hover:bg-green-600 cursor-pointer"
          >
            <div className="flex items-center gap-2">
              {item.icon}
              <span>{item.label}</span>
            </div>

            {item.badge > 0 && (
              <Badge className="bg-green-600 text-white px-2 py-0.5 text-xs rounded-full">
                {item.badge}
              </Badge>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};

export default Status;