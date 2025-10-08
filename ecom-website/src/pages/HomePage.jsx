import React from 'react';
import './HomePage.css';
import Header from '../components/header';
import ProductContainer from '../components/ProductContainer';
import axios from 'axios';
import { useEffect, useState } from 'react';

function HomePage({Cart, loadCart}) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getHomeData = async () => {
      const res = await axios.get('/api/products')
      setProducts(res.data);

    }
    getHomeData();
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
                loadCart={loadCart}
              />
            ))
          }

        </div>
      </div>
    </>
  )
}

export default HomePage