import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, deleteProduct } from "../services/api";
import ProductDetail from "./ProductDetail";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [detailedProduct, setDetailedProduct] = useState(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const { data } = await fetchProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    try {
      await deleteProduct(id);
      setProducts(products.filter((p) => p._id !== id));
      showNotification("Product deleted successfully", 'success');
    } catch (error) {
      console.error("Error deleting product:", error);
      showNotification("Failed to delete product. Please try again.", 'error');
    }
  };

  const handleSelectProduct = (id) => {
    setSelectedProducts(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedProducts.length === products.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(products.map(p => p._id));
    }
  };

  const handleBulkDelete = async () => {
    const confirmDelete = window.confirm(`Are you sure you want to delete ${selectedProducts.length} product(s)?`);
    if (!confirmDelete) return;

    try {
      for (const id of selectedProducts) {
        await deleteProduct(id);
      }
      const count = selectedProducts.length;
      setProducts(products.filter(p => !selectedProducts.includes(p._id)));
      setSelectedProducts([]);
      showNotification(`${count} product(s) deleted successfully`, 'success');
    } catch (error) {
      console.error("Error deleting products:", error);
      showNotification("Failed to delete some products.", 'error');
    }
  };

  const handleDetailProductUpdate = (updatedProduct) => {
    setProducts(products.map(p => p._id === updatedProduct._id ? updatedProduct : p));
    setDetailedProduct(updatedProduct);
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div style={{ padding: '40px', borderRadius: '50%', border: '4px solid rgba(79, 70, 229, 0.1)', borderTopColor: '#4F46E5', animation: 'spin 1s linear infinite' }}></div>
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <>
      {detailedProduct && (
        <ProductDetail
          product={detailedProduct}
          onClose={() => setDetailedProduct(null)}
          onUpdate={handleDetailProductUpdate}
        />
      )}

      <div className="page-wrapper">
        {notification && (
          <div className="glass-container" style={{
            padding: '16px 24px',
            marginBottom: '24px',
            backgroundColor: notification.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            color: notification.type === 'success' ? '#065F46' : '#991B1B',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{ fontSize: '20px' }}>{notification.type === 'success' ? '✨' : '⚠️'}</span>
            {notification.message}
          </div>
        )}

        <div className="glass-container" style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '32px', background: 'linear-gradient(to right, #4F46E5, #ec4899)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
              Your Products
            </h1>
            <p style={{ margin: '8px 0 0 0', color: 'var(--text-muted)' }}>Manage your inventory beautifully.</p>
          </div>

          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: '500' }}>
              <input
                type="checkbox"
                checked={selectedProducts.length === products.length && products.length > 0}
                onChange={handleSelectAll}
                style={{ width: '18px', height: '18px', accentColor: 'var(--primary)', cursor: 'pointer' }}
              />
              Select All
            </label>

            {selectedProducts.length > 0 && (
              <button
                onClick={handleBulkDelete}
                style={{
                  backgroundColor: 'var(--danger)', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 6px rgba(239, 68, 68, 0.2)'
                }}
              >
                Delete Selected ({selectedProducts.length})
              </button>
            )}
          </div>
        </div>

        {products.length === 0 ? (
          <div className="glass-container fade-in-up" style={{ textAlign: 'center', padding: '80px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <div style={{ fontSize: '64px', opacity: 0.6, animation: 'pulse 3s infinite' }}>📦</div>
            <h3 style={{ margin: 0, fontSize: '24px', color: 'var(--text-main)' }}>No products yet</h3>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '16px', maxWidth: '400px' }}>
              Start building your inventory by adding your first product. It's quick and easy!
            </p>
            <Link
              to="/add"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'var(--primary)',
                color: 'white',
                textDecoration: 'none',
                padding: '12px 24px',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '16px',
                marginTop: '16px',
                boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
                transition: 'all 0.2s ease'
              }}
            >
              <span>➕</span>
              Add Your First Product
            </Link>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product, index) => (
              <div
                key={product._id}
                className="glass-card fade-in-up"
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  borderTop: selectedProducts.includes(product._id) ? '4px solid var(--primary)' : '4px solid transparent',
                  position: 'relative',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div style={{ position: 'absolute', top: '24px', right: '24px' }}>
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product._id)}
                    onChange={() => handleSelectProduct(product._id)}
                    style={{ cursor: 'pointer', width: '20px', height: '20px', accentColor: 'var(--primary)' }}
                  />
                </div>

                <div>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '20px', paddingRight: '32px' }}>{product.name}</h3>
                  <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--primary)' }}>
                    ${product.price.toFixed(2)}
                  </div>
                </div>

                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  backgroundColor: product.inStock ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: product.inStock ? 'var(--secondary)' : 'var(--danger)',
                  fontWeight: '600',
                  fontSize: '14px',
                  width: 'fit-content'
                }}>
                  <span style={{ fontSize: '12px' }}>{product.inStock ? '●' : '○'}</span>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: 'auto', paddingTop: '16px' }}>
                  <button
                    onClick={() => setDetailedProduct(product)}
                    style={{
                      flex: 1, backgroundColor: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)', border: 'none', borderRadius: '8px', padding: '10px', fontWeight: '600', cursor: 'pointer'
                    }}
                  >
                    Details
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    style={{
                      backgroundColor: 'transparent', color: 'var(--danger)', border: '1px solid var(--danger)', borderRadius: '8px', padding: '10px 16px', fontWeight: '600', cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default ProductList;