import React from 'react';
import './HomePage.css';
import Header from '../components/header';
import ProductContainer from '../components/ProductContainer';
import axios from 'axios';
import { useEffect, useState } from 'react';

function HomePage() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    axios.get('http://localhost:3000/api/products')
      .then((response) => {
        setProducts(response.data);
    })
  }, []);

  return (
    <>
      <title>Ecommerce Project</title>
      <Header />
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