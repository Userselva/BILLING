import React, { useState, useEffect } from 'react';
import { getInvoices } from '../api';
import { Calendar, User, IndianRupee } from 'lucide-react';

const Invoices = () => {
    const [invoices, setInvoices] = useState([]);

    useEffect(() => {
        const fetchInvoices = async () => {
            try {
                const res = await getInvoices();
                setInvoices(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchInvoices();
    }, []);

    return (
        <div>
            <header className="header">
                <h1>Invoices</h1>
            </header>

            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoices.map(inv => (
                            <tr key={inv.id}>
                                <td>#{inv.id}</td>
                                <td>{inv.customerName}</td>
                                <td>{new Date(inv.date).toLocaleDateString()}</td>
                                <td>₹{inv.totalAmount.toLocaleString()}</td>
                                <td><span className="badge badge-success">Paid</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {invoices.length === 0 && (
                    <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                        No invoices found.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Invoices;
