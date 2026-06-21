// import React, { useEffect, useState } from "react";
// import Sidebar from "./components/Sidebar";
// import MessageContainer from "./components/MessageContainer";
// import StatusWrapper from "./components/StatusWrapper";


// const Home = () => {
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [isSidebarVisible, setIsSidebarVisible] = useState(true);

//   const handelUserSelect = (user) => {
//     setSelectedUser(user);
//     setIsSidebarVisible(false);
//   };
//   const handelShowSidebar = () => {
//     setIsSidebarVisible(true);
//     setSelectedUser(null);
//   };
//   return (
//     <>
//       <StatusWrapper />
//       <div
//         className="flex justify-between min-w-full
//      md:min-w-[550px] md:max-w-[65%]
//       px-2 h-[95%] md:h-full  
//       rounded-xl shadow-lg
//        bg-gray-400 bg-clip-padding
//         backdrop-filter backdrop-blur-lg 
//         bg-opacity-0"
//       >
//         <div
//           className={`w-full py-2 md:flex ${isSidebarVisible ? "" : "hidden"}`}
//         >
//           <Sidebar onSelectUser={handelUserSelect} />
//         </div>
//         <div
//           className={`divider divider-horizontal px-3 md:flex
//          ${isSidebarVisible ? "" : "hidden"} ${
//             selectedUser ? "block" : "hidden"
//           }`}
//         ></div>
//         <div
//           className={`flex-auto ${
//             selectedUser ? "" : "hidden md:flex"
//           } bg-gray-200}`}
//         >
//           <MessageContainer onBackUser={handelShowSidebar} />
//         </div>
//       </div>
//     </>
//   );
// };

// export default Home;


import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import MessageContainer from "./components/MessageContainer";
import StatusWrapper from "./components/StatusWrapper";

const Home = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  const handleUserSelect = (user) => {
    setSelectedUser(user);
    setIsSidebarVisible(false);
  };

  const handleShowSidebar = () => {
    setIsSidebarVisible(true);
    setSelectedUser(null);
  };

  return (
    <>
      <StatusWrapper />

      <div
        className="flex justify-between min-w-full
        md:min-w-[550px] md:max-w-[65%]
        px-2 h-[95%] md:h-full  
        rounded-xl shadow-lg
        bg-gray-400 bg-clip-padding
        backdrop-filter backdrop-blur-lg 
        bg-opacity-0"
      >

        {/* Sidebar */}
        <div
          className={`w-full py-2 md:flex ${
            isSidebarVisible ? "" : "hidden"
          }`}
        >
          <Sidebar onSelectUser={handleUserSelect} />
        </div>

        {/* Divider */}
        <div
          className={`divider divider-horizontal px-3 ${
            isSidebarVisible && selectedUser ? "flex" : "hidden"
          }`}
        ></div>

        {/* Message Container */}
        <div
          className={`flex-auto ${
            selectedUser ? "" : "hidden md:flex"
          } bg-gray-200`}
        >
<MessageContainer
  onBackUser={handleShowSidebar}
  selectedUser={selectedUser}
/>        </div>

      </div>
    </>
  );
};

export default Home;