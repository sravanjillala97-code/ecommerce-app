import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrderById } from '../services/api';
import './OrderConfirmation.css';

function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const data = await getOrderById(orderId);
      setOrder(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!order) return <div className="error">Order not found</div>;

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>
        <h1>Order Confirmed!</h1>
        <p className="confirmation-message">
          Thank you for your purchase. Your order has been successfully placed.
        </p>
        
        <div className="order-details">
          <h3>Order Details</h3>
          <div className="detail-row">
            <span>Order ID:</span>
            <span className="detail-value">#{order.id}</span>
          </div>
          <div className="detail-row">
            <span>Customer:</span>
            <span className="detail-value">{order.customerName}</span>
          </div>
          <div className="detail-row">
            <span>Email:</span>
            <span className="detail-value">{order.customerEmail}</span>
          </div>
          <div className="detail-row">
            <span>Shipping Address:</span>
            <span className="detail-value">{order.shippingAddress}</span>
          </div>
          <div className="detail-row">
            <span>Order Date:</span>
            <span className="detail-value">{new Date(order.orderDate).toLocaleDateString()}</span>
          </div>
          <div className="detail-row total">
            <span>Total Amount:</span>
            <span className="detail-value">${order.totalAmount.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="order-items">
          <h3>Items Ordered</h3>
          {order.orderItems.map((item, index) => (
            <div key={index} className="order-item">
              <span>{item.productName} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        
        <button className="continue-btn" onClick={() => navigate('/')}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default OrderConfirmation;
