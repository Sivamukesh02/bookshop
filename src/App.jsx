import React from "react";
import './App.css';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import About from './Components/About';
import Books from './Components/Books';
import Contact from './Components/Contact';
function App(){
  return(
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="about" element={<About/>}/>
        <Route path="books" element={<Books/>}/>
        <Route path="contact" element={<Contact/>}/>

      </Routes>
    </HashRouter>
  );
}
export default App;