import React from "react";
import axios from "axios";
import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";

const DeliveryOptions = ({ cartItem, deliveryOptions, loadCart }) => {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((deliveryOption) => {
        let priceString = "FREE Shipping";
        if (deliveryOption.priceCents > 0) {
          priceString = `${formatMoney(deliveryOption.priceCents)} - Shipping`;
        }
        const updateDeliveryOption = async () => {
          await axios.put(`/api/cart-items/${cartItem.productId}`, {
            deliveryOptionId: deliveryOption.id,
          });
          await loadCart();
        };
        return (
          <div
            key={deliveryOption.id}
            onClick={updateDeliveryOption}
            className="delivery-option"
          >
            <input
              type="radio"
              checked={cartItem.deliveryOptionId === deliveryOption.id}
              onChange={() => {}}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.id}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd, MMMM D"
                )}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DeliveryOptions;
