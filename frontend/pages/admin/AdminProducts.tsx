
import React, { useState } from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import { Product } from '../../types';
import Icon from '../../components/common/Icon';
import { Link } from 'react-router-dom';

interface ProductFormModalProps {
    onClose: () => void;
    onSave: (productData: Omit<Product, 'id'>) => Promise<void>;
}

const ProductFormModal: React.FC<ProductFormModalProps> = ({ onClose, onSave }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    const [unit, setUnit] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !price || !stock || !unit || !imageUrl) {
            alert("Please fill out all fields.");
            return;
        }
        setIsLoading(true);
        const productData = { name, description, price: parseFloat(price), stock: parseInt(stock, 10), unit, imageUrl };
        await onSave(productData);
        setIsLoading(false);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-surface rounded-lg shadow-xl p-6 w-full max-w-lg">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-on-surface">Add New Product</h3>
                    <button onClick={onClose} className="text-muted hover:text-on-surface">
                        <Icon name="x" className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-muted mb-1">Product Name</label>
                        <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" required />
                    </div>
                     <div>
                        <label htmlFor="unit" className="block text-sm font-medium text-muted mb-1">Unit (e.g., 1 Litre, 500g)</label>
                        <input type="text" id="unit" value={unit} onChange={e => setUnit(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" required />
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-muted mb-1">Description</label>
                        <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="price" className="block text-sm font-medium text-muted mb-1">Price</label>
                            <input type="number" id="price" value={price} onChange={e => setPrice(e.target.value)} step="0.01" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" required />
                        </div>
                        <div>
                            <label htmlFor="stock" className="block text-sm font-medium text-muted mb-1">Stock</label>
                            <input type="number" id="stock" value={stock} onChange={e => setStock(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" required />
                        </div>
                    </div>
                     <div>
                        <label htmlFor="imageUrl" className="block text-sm font-medium text-muted mb-1">Image URL</label>
                        <input type="text" id="imageUrl" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" required />
                    </div>
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-muted bg-gray-100 rounded-md hover:bg-gray-200">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-on-primary bg-primary rounded-md hover:bg-primary-dark flex items-center" disabled={isLoading}>
                            {isLoading && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>}
                            {isLoading ? 'Saving...' : 'Save Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const AdminProducts: React.FC = () => {
    const { products, addProduct } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Manage Products</h1>
                <div className="flex gap-4">
                    <Link to="/admin" className="flex items-center gap-2 text-primary hover:underline">
                        <Icon name="arrow-left" className="w-4 h-4" />
                        Back to Dashboard
                    </Link>
                    <button onClick={() => setIsModalOpen(true)} className="bg-primary text-on-primary px-4 py-2 rounded-md font-semibold text-sm hover:bg-primary-dark transition-colors flex items-center gap-2">
                        <Icon name="plus" className="w-5 h-5"/>
                        Add Product
                    </button>
                </div>
            </div>

            <div className="bg-surface rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-muted">
                    <thead className="text-xs text-on-surface uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Product Name</th>
                            <th scope="col" className="px-6 py-3">ID</th>
                            <th scope="col" className="px-6 py-3">Price</th>
                            <th scope="col" className="px-6 py-3">Stock</th>
                            <th scope="col" className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product: Product) => (
                            <tr key={product.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-on-surface whitespace-nowrap flex items-center gap-3">
                                    <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded-md object-cover"/>
                                    {product.name}
                                </td>
                                <td className="px-6 py-4">{product.id}</td>
                                <td className="px-6 py-4">${product.price.toFixed(2)}</td>
                                <td className={`px-6 py-4 font-medium ${product.stock < 20 ? 'text-red-500' : 'text-green-600'}`}>
                                    {product.stock}
                                </td>
                                <td className="px-6 py-4">
                                    <button className="font-medium text-primary hover:underline mr-4">Edit</button>
                                    <button className="font-medium text-red-600 hover:underline">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {products.length === 0 && <p className="p-6 text-center text-muted">No products found.</p>}
            </div>
            {isModalOpen && <ProductFormModal onClose={() => setIsModalOpen(false)} onSave={addProduct} />}
        </div>
    );
};

export default AdminProducts;