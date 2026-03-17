import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Scanner from './pages/Scanner';
import AdminDashboard from './pages/AdminDashboard';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      {/* ✅ FIXED Tailwind class */}
      <div className="min-h-screen bg-background text-text">
        <Navbar />

        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/scan" element={<Scanner />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>

        {/* ✅ ADDED Toaster */}
        <Toaster position="top-right" reverseOrder={false} />
      </div>
    </Router>
  );
}

export default App;