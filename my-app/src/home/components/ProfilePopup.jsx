// src/components/ProfilePopup.js
import React from 'react';

const ProfilePopup = ({ profile }) => {
  return (
    <div className="absolute top-14 right-5 bg-gray-800 text-white p-4 rounded-xl shadow-lg w-64 z-50">
      <div className="flex items-center mb-4">
        <img
          src={profile.image}
          alt="Avatar"
          className="w-14 h-14 rounded-full mr-3 border border-white"
        />
        <div>
          <h3 className="text-lg font-semibold">{profile.name}</h3>
          <p className="text-xs text-gray-400">Online</p>
        </div>
      </div>
      <p className="text-sm text-gray-300">{profile.about}</p>
    </div>
  );
};

export default ProfilePopup;
