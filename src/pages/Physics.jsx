import React, { useState } from "react";
import { Menu, X, BookOpen } from "lucide-react"; // icons
import Chapter1 from "./physics/Chapter1";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const chapters = [
    "Chapter 1: Measurements",
    "Chapter 2: Motion & Force",
    "Chapter 3: Work & Energy",
    "Chapter 4: Circular Motion",
    "Chapter 5: Oscillations",
    "Chapter 6: Waves",
    "Chapter 7: Heat & Thermodynamics",
    "Chapter 8: Electrostatics",
    "Chapter 9: Current Electricity",
    "Chapter 10: Electromagnetism",
    "Chapter 11: Modern Physics",
    "Chapter 12: Electronics",
  ];

  return (
    <div className="flex  ">
      {/* Sidebar */}
      <div
        className={`${
          isOpen ? "w-64 h-screen" : "overflow-hidden"
        } bg-gray-900 text-white h-[100px] p-4 mt-4 duration-300 `}
      >
        {/* Toggle button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white mb-6"
        >
          {isOpen ? <X size={24} />:<Menu/>}
        </button>

        {/* Heading */}
        <div className="flex items-center gap-2 mb-6">
          <BookOpen size={24} />
          {isOpen && <h1 className="text-xl font-bold">Physics</h1>}
        </div>

        {/* Chapter List */}
        <ul className="space-y-2">
          {chapters.map((chapter, index) => (
            <li
              key={index}
              className="p-2 rounded-md hover:bg-gray-700 cursor-pointer"
            >
              {isOpen ? chapter : ""}
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold">Select a chapter from sidebar</h2>
        <div className="bg-white">
          <Chapter1/>
        </div>
        
      </div>
    </div>
  );
};

export default Sidebar;
