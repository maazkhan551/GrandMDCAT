import React from 'react'
import MCQ from './MCQ';
const Chapter1 = () => {
  const questions = [
    {
      question: "What is the speed of light?",
      options: ["3 × 10^8 m/s", "1.5 × 10^8 m/s", "3 × 10^6 m/s", "None"],
      correctAnswer: "3 × 10^8 m/s",
    },
    {
      question: "Who is known as the father of Physics?",
      options: ["Einstein", "Newton", "Galileo", "Bohr"],
      correctAnswer: "Newton",
    },
  ];
  return (
    <div>
      <div>
      <h1 className="text-2xl font-bold mb-4">Physics MCQs</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
      {questions.map((q, idx) => (
        <MCQ
          key={idx}
          question={q.question}
          options={q.options}
          correctAnswer={q.correctAnswer}
        />
      ))}
      </div>
    </div>
    </div>
  )
}

export default Chapter1
