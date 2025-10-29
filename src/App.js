import React from "react";
import {  Routes, Route } from "react-router-dom";
import Home from "./Home"; 
import About from "./componets/navbar_components/About";
import Help from "./componets/navbar_components/Help";
import Contact from "./componets/navbar_components/Contact";
import Book from "./componets/resource_components/Book";
import Competitive from "./componets/resource_components/Competitive";
import Videocour from "./componets/resource_components/Videocour";
import Hackathon from "./componets/resource_components/Hackathon";
import Internship from "./componets/resource_components/Internship";
import Login from "./componets/navbar_components/Login";
import SignUp from "./componets/navbar_components/SignUp";

function App() {
  return (
   
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/help" element={<Help />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book" element={<Book />} />
        <Route path="/competitive" element={<Competitive />} />
        <Route path="/videocour" element={<Videocour />} />
        <Route path="/hackathon" element={<Hackathon />} />
        <Route path="/internship" element={<Internship/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    
  );
}

export default App;
