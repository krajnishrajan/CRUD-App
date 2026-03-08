import React, { useState } from "react";
import { updateProduct } from "../services/api";

function ProductDetail({ product, onClose, onUpdate }) {
  const [editPrice, setEditPrice] = useState(product.price);
  const [editStock, setEditStock] = useState(product.inStock);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSave = async () => {
    try {
      await updateProduct(product._id, { price: parseFloat(editPrice), inStock: editStock });
      onUpdate({ ...product, price: parseFloat(editPrice), inStock: editStock });
      setMessage("Product updated successfully");
      setTimeout(() => {
        setIsEditing(false);
      }, 1200);
      setTimeout(() => {
        setMessage(null);
      }, 2000);
    } catch (error) {
      console.error("Error updating product:", error);
      setMessage("Failed to update product. " + error.message);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '30px',
        maxWidth: '500px',
        width: '90%',
        boxShadow: '0 4px 6px rgba(0,0,0,0.2)'
      }}>
        <h2 style={{ marginTop: 0, color: '#333' }}>{product.name}</h2>

        {message && (
          <p style={{
            color: message.includes('successfully') ? '#28a745' : '#dc3545',
            fontWeight: 'bold'
          }}>
            {message}
          </p>
        )}

        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#333', display: 'block', marginBottom: '5px' }}>
            Price:
          </label>
          {isEditing ? (
            <input
              type="number"
              value={editPrice}
              onChange={(e) => setEditPrice(e.target.value)}
              style={{
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '16px',
                width: '100%'
              }}
            />
          ) : (
            <p style={{ margin: 0, fontSize: '18px', color: '#666' }}>${product.price}</p>
          )}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: 'bold', color: '#333', display: 'block', marginBottom: '10px' }}>
            Stock Status:
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {isEditing ? (
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  checked={editStock}
                  onChange={(e) => setEditStock(e.target.checked)}
                />
                In Stock
              </label>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{
                  fontSize: '24px',
                  color: product.inStock ? '#28a745' : '#dc3545'
                }}>
                  {product.inStock ? '✓' : '✕'}
                </span>
                <span style={{ fontSize: '16px', color: product.inStock ? '#28a745' : '#dc3545' }}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                style={{
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '10px 15px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#218838'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#28a745'}
              >
                Save
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditPrice(product.price);
                  setEditStock(product.inStock);
                  setMessage(null);
                }}
                style={{
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '10px 15px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#5a6268'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#6c757d'}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  backgroundColor: '#ffc107',
                  color: 'black',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '10px 15px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#e0a800'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#ffc107'}
              >
                Edit
              </button>
            </>
          )}
          <button
            onClick={onClose}
            style={{
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              padding: '10px 15px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#5a6268'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#6c757d'}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
