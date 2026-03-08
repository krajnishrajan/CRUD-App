import React, { useState } from "react";
import { createProduct } from "../services/api";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    inStock: true
  });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createProduct(formData);

      setFormData({
        name: "",
        price: "",
        inStock: true
      });

      setMessage({ text: "Product added successfully! Redirecting...", type: 'success' });
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      console.error("Error adding product:", error);
      setMessage({ text: "Failed to add product. Please try again.", type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '500px', padding: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>✨</div>
          <h2 style={{ margin: 0, fontSize: '28px', color: 'var(--text-main)', background: 'linear-gradient(to right, var(--primary), #ec4899)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            Add New Product
          </h2>
          <p style={{ margin: '8px 0 0 0', color: 'var(--text-muted)' }}>Expand your inventory with a single click.</p>
        </div>

        {message && (
          <div style={{
            padding: '16px',
            borderRadius: '8px',
            marginBottom: '24px',
            backgroundColor: message.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            color: message.type === 'success' ? '#065F46' : '#991B1B',
            textAlign: 'center',
            fontWeight: '600'
          }}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)' }}>Product Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Wireless Noise-Cancelling Headphones"
              required
              style={{
                padding: '14px 16px',
                border: '1px solid rgba(0,0,0,0.1)',
                borderRadius: '8px',
                fontSize: '16px',
                backgroundColor: 'rgba(255,255,255,0.8)',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)' }}>Price ($)</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontWeight: '600' }}>$</span>
              <input
                name="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                required
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '14px 16px 14px 36px',
                  border: '1px solid rgba(0,0,0,0.1)',
                  borderRadius: '8px',
                  fontSize: '16px',
                  backgroundColor: 'rgba(255,255,255,0.8)',
                  transition: 'all 0.3s ease'
                }}
              />
            </div>
          </div>

          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '16px',
            backgroundColor: 'rgba(255,255,255,0.5)',
            borderRadius: '8px',
            cursor: 'pointer',
            border: '1px solid rgba(0,0,0,0.05)',
            transition: 'all 0.2s ease'
          }}>
            <input
              name="inStock"
              type="checkbox"
              checked={formData.inStock}
              onChange={() => setFormData({ ...formData, inStock: !formData.inStock })}
              style={{
                width: '20px',
                height: '20px',
                accentColor: 'var(--primary)',
                cursor: 'pointer'
              }}
            />
            <div>
              <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>Currently in Stock</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Make this product visible to customers immediately.</div>
            </div>
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: '12px',
              padding: '16px',
              backgroundColor: 'var(--primary)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '700',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => !loading && (e.target.style.backgroundColor = 'var(--primary-hover)')}
            onMouseOut={(e) => !loading && (e.target.style.backgroundColor = 'var(--primary)')}
          >
            {loading ? 'Adding Product...' : 'Add Product'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;