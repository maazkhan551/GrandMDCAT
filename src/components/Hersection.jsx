import React from "react";

const HeroSection = () => {
  return (
    <>
      <section className="relative w-full h-screen flex items-center justify-center text-white">
        {/* Background Video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/images/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Content */}
        <div className="relative z-10 text-center px-4 md:px-6 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Crack <span className="text-yellow-400">MDCAT 2025</span> with
            Confidence
          </h1>
          <p className="text-base md:text-lg mb-6">
            Expert notes, quizzes, and past papers to help you succeed in your
            medical entrance journey.
          </p>
          <div className="space-x-4">
            <button className="bg-yellow-400 text-blue-900 px-6 md:px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-yellow-300 transition">
              Start Learning
            </button>
          </div>
        </div>
      </section>
      <section className="py-16 bg-gray-50 text-gray-800">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Why Choose Grand MDCAT?</h2>
          <p className="mb-12 text-gray-600">
            Trusted by thousands of students to prepare smarter, practice
            better, and succeed in MDCAT.
          </p>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
            <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">
                Comprehensive Notes
              </h3>
              <p className="text-gray-600">
                Clear, concise study material designed specifically for MDCAT.
              </p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Practice Tests</h3>
              <p className="text-gray-600">
                Boost your confidence with past papers and timed mock exams.
              </p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Progress Tracking</h3>
              <p className="text-gray-600">
                Track your learning journey with detailed reports that highlight
                your strengths and weak areas, helping you focus where it
                matters most.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
