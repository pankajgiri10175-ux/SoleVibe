import React from 'react';
import './OrderHistory.css';

function OrderHistory({ orders }) {
  if (!orders || orders.length === 0) {
    return (
      <div className="order-history-page">
        <div className="order-history-container">
          <div className="order-empty">
            <div className="empty-icon">📦</div>
            <h2 className="headline-lg">No Orders Yet</h2>
            <p className="body-lg">Your order history will appear here once you make a purchase</p>
          </div>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'tertiary';
      case 'shipped':
        return 'secondary';
      case 'processing':
        return 'primary';
      case 'cancelled':
        return 'error';
      default:
        return 'primary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return '✓';
      case 'shipped':
        return '🚚';
      case 'processing':
        return '⏳';
      case 'cancelled':
        return '✕';
      default:
        return '📦';
    }
  };

  return (
    <div className="order-history-page">
      <div className="order-history-container">
        <div className="order-history-header">
          <div className="telemetry-badge">
            <span className="status-dot pulse-glow"></span>
            <span className="telemetry-label">ORDER HISTORY</span>
          </div>
          <h1 className="headline-lg">Your Orders ({orders.length})</h1>
          <p className="body-md">Track and review your past purchases</p>
        </div>

        <div className="orders-list">
          {orders.map((order, index) => {
            const orderId = order.id || (order._id ? `ORD-${order._id.slice(-6).toUpperCase()}` : `ORD-${index + 1}`);
            const orderDate = order.date || (order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent');
            const statusStr = (order.status || 'processing').toLowerCase();
            const subtotalVal = order.subtotal || 0;
            const discountVal = order.discount || 0;
            const shippingVal = order.shipping || 0;
            const totalVal = order.total !== undefined ? order.total : (subtotalVal - discountVal + shippingVal);

            return (
              <div
                key={order._id || order.id || index}
                className="order-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="order-header">
                  <div className="order-info-left">
                    <h3 className="headline-md">Order #{orderId}</h3>
                    <span className="telemetry-label order-date">{orderDate}</span>
                  </div>
                  <div className={`order-status status-${getStatusColor(statusStr)}`}>
                    <span className="status-icon">{getStatusIcon(statusStr)}</span>
                    <span className="telemetry-label">{statusStr.toUpperCase()}</span>
                  </div>
                </div>

                <div className="order-items">
                  {order.items && order.items.map((item, idx) => {
                    const itemName = item.name || (item.product && item.product.name) || 'Product';
                    const itemImage = item.image || (item.product && item.product.image) || '';
                    const itemPrice = item.price || (item.product && item.product.price) || 0;
                    const itemQty = item.quantity || 1;

                    return (
                      <div key={idx} className="order-item">
                        <div className="order-item-image">
                          {itemImage ? <img src={itemImage} alt={itemName} /> : <div className="no-img">👟</div>}
                        </div>
                        <div className="order-item-details">
                          <h4 className="body-md">{itemName}</h4>
                          <div className="order-item-meta">
                            <span className="telemetry-label">SIZE: US {item.size || 'N/A'}</span>
                            <span className="telemetry-label">QTY: {itemQty}</span>
                          </div>
                        </div>
                        <div className="order-item-price">
                          <span className="telemetry-metric">₹{(itemPrice * itemQty).toLocaleString()}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="order-footer">
                  <div className="order-summary">
                    <div className="summary-row">
                      <span className="body-sm">Subtotal:</span>
                      <span className="body-sm">₹{subtotalVal.toLocaleString()}</span>
                    </div>
                    {discountVal > 0 && (
                      <div className="summary-row discount-row">
                        <span className="body-sm">Discount:</span>
                        <span className="body-sm">-₹{discountVal.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="summary-row">
                      <span className="body-sm">Shipping:</span>
                      <span className="body-sm">₹{shippingVal.toLocaleString()}</span>
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-row summary-total">
                      <span className="headline-sm">Total:</span>
                      <span className="order-total">₹{totalVal.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="order-actions">
                    <button className="btn-order-action btn-track">
                      <span className="telemetry-label">TRACK ORDER</span>
                    </button>
                    <button className="btn-order-action btn-details">
                      <span className="telemetry-label">VIEW DETAILS</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default OrderHistory;
