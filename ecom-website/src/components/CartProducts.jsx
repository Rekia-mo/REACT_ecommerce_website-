import React, { Fragment } from 'react';
import { formatMoney } from '../utils/money.js'
import dayjs from 'dayjs';
import axios from 'axios';

function CartProducts({ quantity, deliveryOptionId, product, deliveryOptions, loadCart }) {

  //THE FIRST TRUE WILL BE selectedDeliveryOption
  const selectedDeliveryOption = deliveryOptions.find((deliveryOption) => (
    deliveryOption.id === deliveryOptionId
  ));

  const deleteProduct = async () => {
    await axios.delete(`/api/cart-items/${product.id}`);
    await loadCart();
  }

  const updateCart = async (optionId) => {
    await axios.put(`/api/cart-items/${product.id}`,
      {
        quantity,
        deliveryOptionId: optionId
      }
    );
  }

  return (
    <>
      <div className="cart-item-container">

        {selectedDeliveryOption && (<div className="delivery-date">
          Delivery date: {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM, D')}
        </div>)}

        <div className="cart-item-details-grid">
          <img className="product-image"
            src={product.image} />

          <div className="cart-item-details">
            <div className="product-name">
              {product.name}
            </div>

            <div className="product-price">
              {formatMoney(product.priceCents)}
            </div>

            <div className="product-quantity">
              <span>
                Quantity: <span className="quantity-label">
                  {quantity}
                </span>
              </span>
              <span className="update-quantity-link link-primary">
                Update
              </span>
              <span className="delete-quantity-link link-primary"
                onClick={deleteProduct}>
                Delete
              </span>
            </div>
          </div>

          <div className="delivery-options">
            <div className="delivery-options-title">
              Choose a delivery option:
            </div>
            {
              deliveryOptions.map((option, _) => {

                const updateOption = async (optionId) => {
                  await updateCart(optionId);
                  await loadCart();
                }

                return (
                  <Fragment key={option.id}>
                    <div className="delivery-option"
                      onClick={() => {
                        updateOption(option.id);
                      }}>

                      <input type="radio"

                        onChange={() => { }}

                        checked={option.id === deliveryOptionId}

                        className="delivery-option-input"
                        name={`delivery-option-${product.id}`} />
                      <div>
                        <div className="delivery-option-date">
                          {dayjs(option.estimatedDeliveryTimeMs).format('dddd, MMMM, D')}
                        </div>
                        <div className="delivery-option-price">
                          {(option.priceCents == 0) ?
                            'Free Shepping'
                            : `${formatMoney(option.priceCents)} - Shipping`}
                        </div>
                      </div>
                    </div>
                  </Fragment>
                )

              })
            }

          </div>
        </div>
      </div>
    </>
  )
}

export default CartProducts