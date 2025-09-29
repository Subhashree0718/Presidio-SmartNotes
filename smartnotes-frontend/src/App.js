import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; // Import Toaster

import Login from './pages/Login';
import Signup from './pages/Signup';
import Notes from './pages/Notes';
// Make sure you also import your global css
import './index.css'; 

function App() {
  return (
    <Router>
      {/* This component will render all toast notifications */}
      <Toaster position="top-right" reverseOrder={false} />
      
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/notes" element={<Notes />} />
        {/* Add a default route */}
        <Route path="/" element={<Login />} /> 
      </Routes>
    </Router>
  );
}

export default App;