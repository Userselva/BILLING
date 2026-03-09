import React, { useState, useEffect } from 'react';
import { getProducts, saveProduct } from '../api';
import { Plus } from 'lucide-react';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '' });

    const fetchProducts = async () => {
        try {
            const res = await getProducts();
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await saveProduct({ ...newProduct, price: parseFloat(newProduct.price) });
            setNewProduct({ name: '', price: '', description: '' });
            setShowForm(false);
            fetchProducts();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <header className="header">
                <h1>Products</h1>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                    <Plus size={18} />
                    {showForm ? 'Cancel' : 'Add Product'}
                </button>
            </header>

            {showForm && (
                <div className="card">
                    <h2>Add New Product</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="grid">
                            <div className="form-group">
                                <label>Product Name</label>
                                <input
                                    className="input"
                                    value={newProduct.name}
                                    onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Price (₹)</label>
                                <input
                                    className="input"
                                    type="number"
                                    value={newProduct.price}
                                    onChange={e => setNewProduct({ ...newProduct, price: e.target.value })}
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <textarea
                                className="input"
                                rows="3"
                                value={newProduct.description}
                                onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">Save Product</button>
                    </form>
                </div>
            )}

            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(prod => (
                            <tr key={prod.id}>
                                <td>#{prod.id}</td>
                                <td>{prod.name}</td>
                                <td>₹{prod.price.toLocaleString()}</td>
                                <td>{prod.description}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Products;
