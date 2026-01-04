import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, deleteProduct } from '../services/api';
import './ProductList.css';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id);
        fetchProducts();
      } catch (err) {
        console.error('Error deleting product:', err);
        alert('Failed to delete product');
      }
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="product-list-page">
      <div className="page-header">
        <h2>Product Management</h2>
        <Link to="/products/add" className="add-btn">
          ➕ Add New Product
        </Link>
      </div>

      <div className="products-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>
                  <img 
                    src={product.imageUrl || 'https://via.placeholder.com/60'} 
                    alt={product.name}
                    className="product-thumb"
                  />
                </td>
                <td className="product-name">{product.name}</td>
                <td><span className="category-badge">{product.category}</span></td>
                <td className="price">${product.price}</td>
                <td>
                  <span className={`stock ${product.stock < 10 ? 'low' : ''}`}>
                    {product.stock}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <Link to={`/products/edit/${product.id}`} className="btn-edit">
                      ✏️ Edit
                    </Link>
                    <button 
                      onClick={() => handleDelete(product.id)} 
                      className="btn-delete"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {products.length === 0 && (
        <div className="no-products">
          <p>No products found. Add your first product!</p>
        </div>
      )}
    </div>
  );
}

export default ProductList;
