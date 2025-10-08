import React, { Fragment } from 'react';
import { useState } from 'react';
import { formatMoney } from '../utils/money.js'
import dayjs from 'dayjs';

function CartProducts({ quantity, deliveryOptionId, product, deliveryOptions }) {

  // const [deliveryOptionIdd,setDeliveryOptionIdd] = useState(deliveryOptionId);

  //THE FIRST TRUE WILL BE selectedDeliveryOption
  const selectedDeliveryOption = deliveryOptions.find((deliveryOption) => (
    deliveryOption.id === deliveryOptionId
  ));

  // const [deliveryDay, setDeliveryDay] = useState(selectedDeliveryOption.estimatedDeliveryTimeMs)

  return (
    <>
      <div className="cart-item-container">

        {selectedDeliveryOption&&(<div className="delivery-date">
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
              <span className="delete-quantity-link link-primary">
                Delete
              </span>
            </div>
          </div>

          <div className="delivery-options">
            <div className="delivery-options-title">
              Choose a delivery option:
            </div>
            {
              deliveryOptions.map((option, _) => (
                <Fragment key={option.id}>
                  <div className="delivery-option">
                    <input type="radio"

                      // onChange={() => {
                      //   setDeliveryDay(option.estimatedDeliveryTimeMs);

                      //   axios.put(`/api/cart-items/:${product.id}`)
                      //     .then((response) => {
                      //       setDeliveryOptionIdd(response.data.deliveryOptionId);
                      //     });
                      // }}

                      checked={option.id === deliveryOptionId}

                      readOnly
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
              ))
            }

          </div>
        </div>
      </div>
    </>
  )
}

export default CartProducts