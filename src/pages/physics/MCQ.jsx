import { useState } from "react";

const MCQ = ({ question, options, correctAnswer }) => {
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleAnswer = (option) => {
    setSelected(option);
    setIsCorrect(option === correctAnswer);
  };

  return (
    <div className="p-4 border rounded-lg shadow-md mb-4">
      <h3 className="font-bold mb-2">{question}</h3>
      <ul>
        {options.map((option, idx) => (
          <li key={idx}>
            <button
              onClick={() => handleAnswer(option)}
              className={`w-full text-left px-3 py-2 my-1 rounded 
                ${selected === option
                  ? isCorrect
                    ? "bg-green-500 text-white"
                    : "bg-red-500 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
                }`}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
      {selected && (
        <p className="mt-2 font-medium">
          {isCorrect ? "✅ Correct!" : "❌ Wrong, try again"}
        </p>
      )}
    </div>
  );
};

export default MCQ;

