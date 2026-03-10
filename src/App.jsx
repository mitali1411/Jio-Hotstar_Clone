import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Movies from './pages/Movies';
import Shows from './pages/Shows';
import Sports from './pages/Sports';
import Category from './pages/Category';
import Explore from './pages/Explore';
import Profile from './pages/Profile';
import Sidebar from './components/Sidebar';

const App = () => {
  return (
    <BrowserRouter>
    <Sidebar/>
    <div className="ml-[90px] p-6 bg-[#040714] min-h-screen text-white">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/shows" element={<Shows />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/categories" element={<Category />} />
        <Route path="/mypage" element={<Profile />} />
      </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App