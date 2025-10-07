import React from 'react'
import './ordersPge.css'
import Header from '../components/header';
import { useEffect, useState } from 'react';
import axios from 'axios';
import OrderContainer from '../components/OrderContainer';


function OrdersPage({Cart}) {
  const [orders, setOrders] = useState([]);

  useEffect(()=>{
    axios.get('/api/orders?expand=products')
     .then((res)=>{
        setOrders(res.data);
     })
  },[]);

  return (
    <>
      <title>Orders</title>
      
      <Header cart={Cart}/>
      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {
            orders.map((order,_)=>(
              <OrderContainer key={order.id} {...order}/>
            ))
          }
        </div>
      </div>

    </>
  )
}

export default OrdersPage