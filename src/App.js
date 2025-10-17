import './App.css';
import Header from './components/header';
import Home from './components/home';
import Client from './components/client';
import ProductPage from './components/product';
import Login from './components/login';
import Signup from './components/signup';
import Profile from './components/profile';
import Cart from './components/cart';
import Footer from './components/footer';
import Privacy from './components/privacy';
import Terms from './components/terms';
import Contact from './components/contact';
import { Routes, Route } from 'react-router-dom';


function App() {
  return (
    <div>
      <Header />
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/client" element={<Client />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div style={{padding:20}}>404 - Page not found</div>} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
