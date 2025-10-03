import React from "react";
import Subjects from "./subjects";

const SendSub = () => {
  const subjects = [
    {
      id: 1,
      title: "Physics",
      description: "Understand the laws of nature",
      image: "/images/Physics.jpeg",
    },
    {
      id: 2,
      title: "Chemistry",
      description: "Explore the world of molecules",
      image: "/images/chemistry.webp",
    },
    {
      id: 3,
      title: "Biology",
      description: "Learn about living organisms",
      image: "/images/biology.jpeg",
    },
    {
      id: 4,
      title: "English",
      description: "Improve your language skills",
      image: "/images/english.jpeg",
    },
    {
      id: 5, 
      title: "Logical Reasoning", 
      description: "Sharpen your critical thinking and problem-solving skills.", 
      image: "/images/logical.webp"
    },
  ];
  return (
    <div>
      <div className="py-10">
        <h2
          className="text-center text-3xl font-bold"
          style={{ fontFamily: "Times New Roman, serif" }}
        >
          MDCAT subjects - Pick and learn
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
          {subjects.map((subject) => (
            <Subjects
              key={subject.id}
              title={subject.title}
              description={subject.description}
              image={subject.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SendSub;
