import React from "react";

const PostModal = ({ post, onClose }) => {
  if (!post) return null;

  return (
   
    <div className="fixed inset-0 bg-transparent bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white max-w-4xl w-full mx-4 rounded-xl shadow-2xl overflow-hidden transform transition-all">
        <div className="bg-gradient-to-r from-green-700 to-green-900 text-white px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/25/FIRST_logo.svg"
              alt="FIRST Logo"
              className="w-14 h-auto rounded-full border-2 border-white"
            />
            <h2 className="text-lg md:text-xl font-bold">
              Thank You FIRST Community for Helping Team Cymru Reach a New CSIRT
              Assistance Program Milestone
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-white text-2xl font-bold hover:text-gray-300 transition-colors duration-200"
          >
            ✖
          </button>
        </div>

        <div className="p-6 text-gray-800 space-y-4 overflow-y-auto max-h-[75vh]">
          <p className="text-sm italic text-gray-600 border-l-4 border-green-700 pl-3">
            Together, We’re Creating Better Threat Intelligence Sharing for the
            World
          </p>
          <p className="text-xs text-gray-500 mb-3">
            By Jacomo Piccolini, Outreach Team Lead, Team Cymru <br />
            Monday, January 26th, 2020
          </p>
          <p className="leading-relaxed text-justify">{post.body}</p>
          <p className="leading-relaxed text-justify">
            Since 2005, Team Cymru’s mission has been to save and improve lives
            by working with public and private sector entities to discover,
            track, and take down threat actors and criminal activities. We do
            this by delivering comprehensive visibility into global cyber threat
            activity. For over 15 years, we’ve built data sharing partnerships
            on a global scale that allow us to collect, process, and aggregate
            global network traffic and 50+ other types of data to give our
            clients Pure Signal™.
          </p>
        </div>

        <div className="px-6 py-4 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition-colors duration-200 font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostModal;
