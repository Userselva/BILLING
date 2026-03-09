import React, { useState, useEffect } from 'react';
import { getProducts, createInvoice } from '../api';
import { Plus, Trash2, Save, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CreateInvoice = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [customerName, setCustomerName] = useState('');
    const [selectedItems, setSelectedItems] = useState([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const fetchProducts = async () => {
            const res = await getProducts();
            setProducts(res.data);
        };
        fetchProducts();
    }, []);

    const addItem = () => {
        setSelectedItems([...selectedItems, { product: null, quantity: 1, subtotal: 0 }]);
    };

    const removeItem = (index) => {
        const newItems = selectedItems.filter((_, i) => i !== index);
        setSelectedItems(newItems);
        calculateTotal(newItems);
    };

    const handleProductChange = (index, productId) => {
        const product = products.find(p => p.id === parseInt(productId));
        const newItems = [...selectedItems];
        newItems[index] = {
            ...newItems[index],
            product: product,
            subtotal: product ? product.price * newItems[index].quantity : 0
        };
        setSelectedItems(newItems);
        calculateTotal(newItems);
    };

    const handleQuantityChange = (index, quantity) => {
        const newItems = [...selectedItems];
        const qty = parseInt(quantity) || 0;
        newItems[index] = {
            ...newItems[index],
            quantity: qty,
            subtotal: newItems[index].product ? newItems[index].product.price * qty : 0
        };
        setSelectedItems(newItems);
        calculateTotal(newItems);
    };

    const calculateTotal = (items) => {
        const t = items.reduce((sum, item) => sum + item.subtotal, 0);
        setTotal(t);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (selectedItems.length === 0) {
            alert("Please add at least one item");
            return;
        }

        const invoiceData = {
            customerName,
            items: selectedItems.filter(item => item.product).map(item => ({
                product: { id: item.product.id },
                quantity: item.quantity
            }))
        };

        try {
            await createInvoice(invoiceData);
            navigate('/invoices');
        } catch (err) {
            console.error("Error creating invoice", err);
        }
    };

    return (
        <div>
            <header className="header">
                <h1>Create New Invoice</h1>
            </header>

            <form onSubmit={handleSubmit}>
                <div className="card">
                    <div className="form-group" style={{ maxWidth: '400px' }}>
                        <label>Customer Name</label>
                        <input
                            className="input"
                            value={customerName}
                            onChange={e => setCustomerName(e.target.value)}
                            placeholder="Enter customer name"
                            required
                        />
                    </div>
                </div>

                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2>Invoice Items</h2>
                        <button type="button" className="btn btn-secondary" onClick={addItem}>
                            <Plus size={18} />
                            Add Item
                        </button>
                    </div>

                    <table className="table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Price</th>
                                <th style={{ width: '120px' }}>Quantity</th>
                                <th>Subtotal</th>
                                <th style={{ width: '50px' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {selectedItems.map((item, index) => (
                                <tr key={index}>
                                    <td>
                                        <select
                                            className="input"
                                            onChange={(e) => handleProductChange(index, e.target.value)}
                                            required
                                        >
                                            <option value="">Select Product</option>
                                            {products.map(p => (
                                                <option key={p.id} value={p.id}>{p.name}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td>₹{item.product ? item.product.price.toLocaleString() : '0'}</td>
                                    <td>
                                        <input
                                            type="number"
                                            className="input"
                                            min="1"
                                            value={item.quantity}
                                            onChange={(e) => handleQuantityChange(index, e.target.value)}
                                        />
                                    </td>
                                    <td>₹{item.subtotal.toLocaleString()}</td>
                                    <td>
                                        <button type="button" style={{ color: 'var(--danger)', background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => removeItem(index)}>
                                            <Trash2 size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {selectedItems.length === 0 && (
                        <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                            No items added. Click 'Add Item' to start.
                        </p>
                    )}

                    <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '1.125rem', color: 'var(--text-muted)' }}>Grand Total</div>
                            <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--primary)' }}>₹{total.toLocaleString()}</div>
                            <button type="submit" className="btn btn-primary" style={{ marginTop: '1.5rem', width: '200px' }}>
                                <Send size={18} />
                                Generate Invoice
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default CreateInvoice;
