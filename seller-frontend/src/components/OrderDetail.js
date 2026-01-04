import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrderById, updateOrderStatus } from '../services/api';
import './OrderDetail.css';

function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const data = await getOrderById(id);
      setOrder(data);
    } catch (err) {
      console.error('Error fetching order:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    if (!window.confirm(`Update order status to ${newStatus}?`)) return;
    
    setUpdating(true);
    try {
      await updateOrderStatus(id, newStatus);
      fetchOrder();
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update order status');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="loading">Loading order details...</div>;
  if (!order) return <div className="error">Order not found</div>;

  return (
    <div className="order-detail-page">
      <div className="page-header">
        <h2>Order #{order.id}</h2>
        <button className="back-btn" onClick={() => navigate('/orders')}>
          ← Back to Orders
        </button>
      </div>

      <div className="order-info-grid">
        <div className="info-card">
          <h3>Customer Information</h3>
          <div className="info-row">
            <span className="label">Name:</span>
            <span className="value">{order.customerName}</span>
          </div>
          <div className="info-row">
            <span className="label">Email:</span>
            <span className="value">{order.customerEmail}</span>
          </div>
          <div className="info-row">
            <span className="label">Phone:</span>
            <span className="value">{order.customerPhone || 'N/A'}</span>
          </div>
          <div className="info-row">
            <span className="label">Address:</span>
            <span className="value">{order.shippingAddress}</span>
          </div>
        </div>

        <div className="info-card">
          <h3>Order Details</h3>
          <div className="info-row">
            <span className="label">Order Date:</span>
            <span className="value">{new Date(order.orderDate).toLocaleString()}</span>
          </div>
          <div className="info-row">
            <span className="label">Status:</span>
            <span className={`status-badge ${order.status.toLowerCase()}`}>
              {order.status}
            </span>
          </div>
          <div className="info-row">
            <span className="label">Total Amount:</span>
            <span className="value amount">${order.totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="order-items-section">
        <h3>Order Items</h3>
        <table className="items-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {order.orderItems.map((item, index) => (
              <tr key={index}>
                <td>{item.productName}</td>
                <td>{item.quantity}</td>
                <td>${item.price.toFixed(2)}</td>
                <td className="subtotal">${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3"><strong>Total</strong></td>
              <td className="total">${order.totalAmount.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="status-actions">
        <h3>Update Order Status</h3>
        <div className="status-buttons">
          <button 
            onClick={() => handleStatusUpdate('PROCESSING')}
            disabled={updating || order.status === 'PROCESSING'}
            className="status-btn processing"
          >
            Mark as Processing
          </button>
          <button 
            onClick={() => handleStatusUpdate('SHIPPED')}
            disabled={updating || order.status === 'SHIPPED'}
            className="status-btn shipped"
          >
            Mark as Shipped
          </button>
          <button 
            onClick={() => handleStatusUpdate('DELIVERED')}
            disabled={updating || order.status === 'DELIVERED'}
            className="status-btn delivered"
          >
            Mark as Delivered
          </button>
          <button 
            onClick={() => handleStatusUpdate('CANCELLED')}
            disabled={updating || order.status === 'CANCELLED'}
            className="status-btn cancelled"
          >
            Cancel Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderDetail;
