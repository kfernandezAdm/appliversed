import React, { useState } from 'react';
import axios from 'axios';

const CreateProductForm = ({ onClose, refreshProducts }) => {
  const [productData, setProductData] = useState({
    product: '',
    description: '',
    maxprices: 1400,
    minprice: 400,
    perks: '',
    includes: '',
    bought: 0,
    liked: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData({
      ...productData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    // Convert perks and includes to arrays
    const productDataToSend = {
      ...productData,
      perks: productData.perks.split(',').map(item => item.trim()),
      includes: productData.includes.split(',').map(item => item.trim()),
    };
  
    console.log('Product data being sent:', productDataToSend);
  
    try {
      const response = await axios.post('/api/dashboard/products', productDataToSend, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (response.status === 201) {
        alert('Product created successfully!');
        refreshProducts();
        onClose();
      } else {
        alert('Error creating product');
      }
    } catch (error) {
      console.error('Error creating product:', error);
    }
  };
  return (
    <div>
      <h3>Create Product</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            name="product"
            className="form-control"
            value={productData.product}
            onChange={handleChange}
            placeholder="Product Name"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            className="form-control"
            value={productData.description}
            onChange={handleChange}
            placeholder="Description"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Max Price</label>
          <input
            name="maxprices"
            className="form-control"
            type="number"
            value={productData.maxprices}
            onChange={handleChange}
            placeholder="Max Price"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Min Price</label>
          <input
            name="minprice"
            className="form-control"
            type="number"
            value={productData.minprice}
            onChange={handleChange}
            placeholder="Min Price"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Perks</label>
          <input
            name="perks"  // Ensure this matches the key in productData
            className="form-control"
            value={productData.perks}
            onChange={handleChange}
            placeholder="Perks"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Includes</label>
          <input
            name="includes"
            className="form-control"
            value={productData.includes}
            onChange={handleChange}
            placeholder="Includes"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Bought</label>
          <input
            name="bought"
            className="form-control"
            type="number"
            value={productData.bought}
            onChange={handleChange}
            placeholder="Bought"
          />
        </div>

        <button type="submit" className="btn btn-success">Create Product</button>
      </form>
    </div>
  );
};

export default CreateProductForm;
