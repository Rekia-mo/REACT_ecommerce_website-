import React from 'react';
import './HomePage.css';
import Header from '../components/header';
import { products } from '../../starting-code/data/products';
import ProductContainer from '../components/ProductContainer';


function HomePage() {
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