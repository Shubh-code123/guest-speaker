import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from './components/Header';
import Home from './pages/Home';
import Footer from './components/Footer';
import About from './pages/About';
import EventPage from './pages/EventPage';
import Courses from './pages/Courses';
import WebDevelopment from './pages/WebDevelopment';
import DSA from './pages/DSA';
import Gate from './pages/Gate';
import PlacementPreparation from './pages/PlacementPreparation';
import Contact from './pages/Contact';


function App() {
  return (
    <Router>
      <Header/>
        <Routes>

     <Route path="/" element={<Home/>}/>
     <Route path="/about" element={<About/>} />
     <Route path="/EventPage" element={<EventPage/>} />
     <Route path="/courses" element={<Courses/>} />
     <Route path="/web-development" element={<WebDevelopment/>} />
     <Route path="/dsa" element={<DSA/>} />
     <Route path="/gate" element={<Gate/>} />
     <Route path="/placement-prep" element={<PlacementPreparation/>} />
     <Route path="/contact" element={<Contact/>} />

        </Routes>
        <Footer/>
    </Router>
  )
}

export default App
