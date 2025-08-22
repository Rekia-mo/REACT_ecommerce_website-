import React from 'react';
import './HomePage.css';
import Header from '../components/header';
import { products } from '../../starting-code/data/products';
import ProductContainer from '../components/ProductContainer';


function HomePage() {
  fetch('http://localhost:3000/api/products')
    .then((response)=>{
      return response.json();
    }).then((data)=>{
      console.log(data);
    })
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