import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import SendSub from "./components/SendSub";
import Physics from "./pages/Physics";
import HeroSection from "./components/Hersection";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection /> <SendSub />
            </>
          }
        />

        {/* <Route path="/biology" element={<Biology />} /> */}
        <Route path="/physics" element={<Physics />} />
        {/* <Route path="/chemistry" element={<Chemistry />} />
        <Route path="/english" element={<English />} />
        <Route path="/logical-reasoning" element={<LogicalReasoning />} /> */}
      </Routes>
    </>
  );
}

export default App;
