import axios from "axios";
import { useEffect, useState } from "react";
import Header from "../../components/Header";
import OrderSummary from "./OrderSummary";
import PaymentSummary from "./PaymentSummary";
import "./checkoutPage.css";

const CheckoutPage = ({ cart, loadCart }) => {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState({});
  useEffect(() => {
    const getDeliveryOptions = async () => {
      const response = await axios.get(
        "/api/delivery-options?expand=estimatedDeliveryTime"
      );
      setDeliveryOptions(response.data);
    };
    getDeliveryOptions();
    const getPaymentSummary = async () => {
      const response = await axios.get("/api/payment-summary");
      setPaymentSummary(response.data);
    };
    getPaymentSummary();
  }, [cart]);

  return (
    <>
      <title>Checkout</title>
      <Header cart={cart} />
      <div className="checkout-page">
        <div className="page-title">Review your order</div>
        <div className="checkout-grid">
          <OrderSummary
            cart={cart}
            loadCart={loadCart}
            deliveryOptions={deliveryOptions}
          />
          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
          {paymentSummary === null && <h1>Votre Panier est vide</h1>}
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;
