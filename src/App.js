import React from "react";
import { BrowserRouter as Router, Route, Routes, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
function App() {
  return (
    <Router>
      <h1>My React Multi Page Router App</h1>
      <nav>
        <NavLink to="/">Home</NavLink> 
        <NavLink to="/About">About</NavLink> 
        <NavLink to="/Contact">Contact</NavLink> 
      </nav>
      <Routes>
        <Route  path="/" element={<Home />} />
        <Route  path="/About" element={<About />} />
        <Route  path="/Contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}
export default App;