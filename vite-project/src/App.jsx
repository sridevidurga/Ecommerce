import React from 'react';
import Homepage from './Pages/Homepage';
import Productpage from './Pages/Productpage.jsx';
import Cartpage from './Pages/Cartpage.jsx';
import { CartProvider } from './Context/CartContext1.jsx';
import Purchasepage from './Pages/Purchasepage.jsx';
import Navbar from './Componanat/Navbar.jsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Deliverypage from './Pages/Deliverypage.jsx';

import './App.css';

function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/product/:id" element={<Productpage />} />
        <Route path="/cart" element={<Cartpage />} />
        <Route path="/purchase" element={<Purchasepage />} />
        <Route path="/delivery" element={<Deliverypage />} />
      </Routes>
    </Router>
  );
}

export default App;
