import React, { useState, useEffect } from 'react';
import { getInvoices, getProducts } from '../api';
import { FileText, Package, IndianRupee, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalInvoices: 0,
        totalRevenue: 0,
        totalProducts: 0
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [invRes, prodRes] = await Promise.all([getInvoices(), getProducts()]);
                const invoices = invRes.data;
                const products = prodRes.data;
                const revenue = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0);

                setStats({
                    totalInvoices: invoices.length,
                    totalRevenue: revenue,
                    totalProducts: products.length
                });
            } catch (error) {
                console.error("Error fetching dashboard data", error);
            }
        };
        fetchData();
    }, []);

    return (
        <div>
            <header className="header">
                <h1>Dashboard</h1>
            </header>

            <div className="grid">
                <div className="stat-card">
                    <div className="stat-label">Total Invoices</div>
                    <div className="stat-value">{stats.totalInvoices}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Total Revenue</div>
                    <div className="stat-value">₹{stats.totalRevenue.toLocaleString()}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Total Products</div>
                    <div className="stat-value">{stats.totalProducts}</div>
                </div>
            </div>

            <div className="card" style={{ marginTop: '2rem' }}>
                <h2>Recent Transactions</h2>
                <p style={{ color: 'var(--text-muted)' }}>Check the Invoices tab for detailed history.</p>
            </div>
        </div>
    );
};

export default Dashboard;
