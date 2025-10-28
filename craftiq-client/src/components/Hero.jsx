import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const Hero = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="px-4 sm:px-20 xl:px-32 relative inline-flex flex-col w-full justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl font-semibold mx-auto leading-[1.2] bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
          Boost Your Creativity <br /> With
          <span className="text-cyan-500"> Powerful AI Tools</span>
        </h1>
        <p className="mt-4 max-w-xs sm:max-w-lg 2xl:max-w-xl m-auto max-sm:text-xs text-gray-700">
          Elevate your content game with our advanced AI suite. Write, design,
          and optimize your workflow like never before
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-4 text-sm max-sm:text-xs ">
        <button
          onClick={() => navigate("/ai")}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-3 rounded-lg hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl"
        >
          Start Creating Now
        </button>
        <button
          onClick={() => {
            // Trigger download for desktop app
            const link = document.createElement("a");
            link.href = "/path/to/desktop/app/download"; // Replace with actual download URL
            link.download = "CraftIQ-Desktop.exe"; // Replace with actual filename
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-3 rounded-lg hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl"
        >
          Download Desktop App
        </button>
        <button
          onClick={() => setShowModal(true)}
          className="bg-white px-10 py-3 rounded-lg border border-gray-300 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg"
        >
          Watch demo
        </button>
      </div>

      <div className="flex items-center gap-4 mt-8 mx-auto text-gray-600">
        <img src={assets.user_group} alt="image" className="h-8" />
        Trusted by many people
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg max-w-4xl w-full mx-4 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-800 text-2xl"
            >
              &times;
            </button>
            <video controls className="w-full h-auto">
              <source src="/demo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;
