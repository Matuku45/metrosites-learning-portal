// C:\Users\Thabiso\metrosites-learning-portal\src\App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './Pages/Home';
import Services from './Pages/Services';
import Tutoring from './Pages/Tutoring';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#060A09] flex flex-col justify-between">
        <Header />
        <main className="flex-grow pt-20"> 
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/tutoring" element={<Tutoring />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}