import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import PlaceList from './pages/PlaceList.jsx';
import PlaceDetail from './pages/PlaceDetail.jsx';
import MapView from './pages/MapView.jsx';
import Admin from './pages/Admin.jsx';
import TambonDetail from './pages/TambonDetail.jsx';
import Products from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/places" element={<PlaceList />} />
        <Route path="/places/:id" element={<PlaceDetail />} />
        <Route path="/tambon/:id" element={<TambonDetail />} />
        <Route path="/map" element={<MapView />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
