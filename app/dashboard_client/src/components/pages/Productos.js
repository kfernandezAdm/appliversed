import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { Line, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, ArcElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend } from 'chart.js';
import  CreateProductForm  from '../organisms/createProduct/CreateProductForm';
import axios from 'axios';

// Register chart elements
ChartJS.register(LineElement, ArcElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

// Separate chart component
const Graphs = () => {
  const lineData = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June'],
    datasets: [
      {
        label: 'Products Sold',
        data: [65, 59, 80, 81, 56, 55],
        fill: false,
        borderColor: 'rgba(75,192,192,1)',
        tension: 0.1,
      },
    ],
  };

  const pieData = {
    labels: ['Electronics', 'Furniture', 'Clothing', 'Toys', 'Food'],
    datasets: [
      {
        data: [300, 50, 100, 40, 120],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
        hoverBackgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
      },
    ],
  };

  return (
    <div className="d-flex justify-content-between p-3">
      <div style={{ width: '45%' }}>
        <Line data={lineData} />
      </div>
      <div style={{ width: '35%' }}>
        <Pie data={pieData} />
      </div>
    </div>
  );
};

const Modal = ({ children, onClose }) => {
  return ReactDOM.createPortal(
    <div className="modal-overlay">
      <div className="modal-content">
        {children}
        <button onClick={onClose} className="btn btn-secondary mt-3">Close</button>
      </div>
    </div>,
    document.getElementById('modal_view')
  );
};

// The Productos component
export function Productos(props) {
  const [products, setProducts] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  // Fetch products data from the server
  useEffect(() => {
    console.log(products);
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/dashboard/products');
      setProducts(response.data.product); // Use 'product' instead of 'products'
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/dashboard/products?id=${currentProduct.id}`);
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleUpdateProduct = async (updatedProduct) => {
    try {
      await axios.put(`/dashboard/products?id=${currentProduct.id}`, updatedProduct);
      fetchProducts();
      setShowEditModal(false);
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  const openEditModal = (product) => {
    setCurrentProduct(product);
    setShowEditModal(true);
  };

  const productslist = products.map((product) => (
    <tr key={product.id}>
      <td onClick={() => openEditModal(product)} className="text-primary" style={{ cursor: 'pointer' }}>{product.id}</td>
      <td onClick={() => openEditModal(product)} className="text-primary" style={{ cursor: 'pointer' }}>{product.product}</td>
      <td>{product.maxprices}</td>
      <td>{new Date(product.createdAt).toLocaleDateString()}</td>
      <td>{new Date(product.updatedAt).toLocaleDateString()}</td>
      <td>{product.total_sold}</td>
      <td>{product.month_sold}</td>
      <td>{product.week_sold}</td>
      <td>{product.best_month}</td>
      <td>
        <button onClick={() => handleDelete(product.id)} className="btn btn-danger btn-sm">
          Delete
        </button>
      </td>
    </tr>
  ));

  return (
    <section className="container mt-4">
      <div className="mb-4">
        <h2>Manejo Productos</h2>
        <div>
          <p>Cantidad: {products.length}</p>
          <button onClick={() => setShowCreateModal(true)} className="btn btn-primary">
            Add Product
          </button>
        </div>
      </div>

      <table className="table table-hover table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product</th>
            <th>Price</th>
            <th>Created</th>
            <th>Edited</th>
            <th>Total Sold</th>
            <th>Month Sold</th>
            <th>Week Sold</th>
            <th>Best Month</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>{productslist}</tbody>
      </table>

      <div>
        <h3>Products Charts</h3>
        <Graphs />
      </div>

      {/* Create Product Modal */}
      {showCreateModal && (
        <Modal onClose={() => setShowCreateModal(false)}>
          <CreateProductForm onClose={() => { setShowCreateModal(false)}} refreshProducts={fetchProducts()} />
        </Modal>
      )}

      {/* Edit Product Modal */}
      {showEditModal && (
        <Modal onClose={() => setShowEditModal(false)}>
          <h3>Edit Product</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const updatedProduct = {
                name: e.target.name.value,
                price: e.target.price.value,
              };
              handleUpdateProduct(updatedProduct);
            }}
          >
            <div className="mb-3">
              <label className="form-label">Product Name</label>
              <input name="name" className="form-control" defaultValue={currentProduct.name} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Product Price</label>
              <input name="price" className="form-control" defaultValue={currentProduct.price} type="number" required />
            </div>
            <button type="submit" className="btn btn-primary">Update</button>
          </form>
        </Modal>
      )}
    </section>
  );
}
