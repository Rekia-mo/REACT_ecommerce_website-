import React from 'react';
import './HomePage.css';
import Header from '../components/header';
import ProductContainer from '../components/ProductContainer';
import axios from 'axios';
import { useEffect, useState } from 'react';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [Cart, setCart] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/products')
      .then((response) => {
        setProducts(response.data);
    });

    axios.get('http://localhost:3000/api/cart-items')
      .then((respons) => {
        setCart(respons.data);
      }
    );

  }, []);

  return (
    <>
      <title>Ecommerce Project</title>
      <Header 
      cart={Cart} />
      <div className="home-page">
        <div className="products-grid">
          {
            products.map((product, _) => (
              <ProductContainer
                key={product.id}
                {...product}
              />
            ))
          }

        </div>
      </div>
    </>
  )
}

export default HomePage