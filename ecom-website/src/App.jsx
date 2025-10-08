import './App.css';
import HomePage from './pages/HomePage';
import CheckoutPage from './pages/CheckoutPage';
import { Routes, Route } from 'react-router';
import OrdersPage from './pages/OrdersPage';
import TrackingPage from './pages/TrackingPage'
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [Cart, setCart] = useState([]);

  const loadCart = async () => {
    const res = await axios.get('/api/cart-items?expand=product');

    setCart(res.data);
  }

  useEffect(() => {
    loadCart();
  }, [])


  return (
    <>
      <Routes>
        <Route index element={<HomePage loadCart={loadCart}  Cart={Cart} />} />

        <Route path='/checkout' element={<CheckoutPage loadCart={loadCart} Cart={Cart} />} />

        <Route path='/orders' element={<OrdersPage Cart={Cart} />} />

        <Route path='/tracking' element={<TrackingPage Cart={Cart} />} />
      </Routes>
    </>
  )
}

export default App
