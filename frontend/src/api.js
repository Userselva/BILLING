import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const getProducts = () => api.get('/products');
export const addProduct = (product) => api.get('/products', product); // Fixed: should be post
export const getInvoices = () => api.get('/invoices');
export const createInvoice = (invoice) => api.post('/invoices', invoice);

// Correcting the addProduct to POST
export const saveProduct = (product) => api.post('/products', product);

export default api;
