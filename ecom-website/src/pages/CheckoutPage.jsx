import React from 'react'
import './checkout-header.css';
import './CheckoutPage.css'
import axios from 'axios';
import { useEffect, useState } from 'react';
import CartProducts from '../components/CartProducts';
import { formatMoney } from '../utils/money.js';
import { useNavigate } from 'react-router';


function CheckoutPage({ Cart, loadCart }) {
  const navigate = useNavigate();

  const [deliveryOptions, setDeliveryOptions] = useState([]);

  const [paymentSummary, setPaymentSummary] = useState(null);

  const getDeliveryOptions = async () => {
    const res = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
    setDeliveryOptions(res.data);

  }

  const loadPaymentSummary = async () => {
    const res = await axios.get('/api/payment-summary');
    setPaymentSummary(res.data);

  }

  const placeOrder = async () => {
    await axios.post('/api/orders');
    await loadCart();
    navigate('/orders');
  }
  
  useEffect(() => {
    getDeliveryOptions();

  }, [])

  useEffect(() => {
    getDeliveryOptions();

    loadPaymentSummary();
  }, [Cart])

  return (
    <>
      <title>Checkout</title>

      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/">
              <img className="logo" src="images/logo.png" />
              <img className="mobile-logo" src="images/mobile-logo.png" />
            </a>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (<a className="return-to-home-link"
              href="/">{paymentSummary?.totalItems} items</a>)
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <div className="order-summary">
            {
              Cart.map((cartItem, _) => (
                <CartProducts
                  key={cartItem.id}
                  {...cartItem}
                  deliveryOptions={deliveryOptions}
                  loadCart={loadCart} 
                 />
              ))
            }


          </div>

          <div className="payment-summary">
            <div className="payment-summary-title">
              Payment Summary
            </div>

            <div className="payment-summary-row">
              <div>Items ({paymentSummary?.totalItems}):</div>
              <div className="payment-summary-money">{formatMoney(paymentSummary?.productCostCents)}</div>
            </div>

            <div className="payment-summary-row">
              <div>Shipping &amp; handling:</div>
              <div className="payment-summary-money">{formatMoney(paymentSummary?.shippingCostCents)}</div>
            </div>

            <div className="payment-summary-row subtotal-row">
              <div>Total before tax:</div>
              <div className="payment-summary-money">{formatMoney(paymentSummary?.totalCostBeforeTaxCents)}</div>
            </div>

            <div className="payment-summary-row">
              <div>Estimated tax (10%):</div>
              <div className="payment-summary-money">{formatMoney(paymentSummary?.taxCents)}</div>
            </div>

            <div className="payment-summary-row total-row">
              <div>Order total:</div>
              <div className="payment-summary-money">{formatMoney(paymentSummary?.totalCostCents)}</div>
            </div>

            <button className="place-order-button button-primary" onClick={placeOrder}>
              Place your order
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default CheckoutPage