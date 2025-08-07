import React from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import { Order, OrderStatus } from '../../types';
import Icon from '../../components/common/Icon';
import { Link } from 'react-router-dom';

const getStatusColor = (status: OrderStatus) => {
    switch(status) {
        case OrderStatus.Delivered: return 'bg-green-100 text-green-800';
        case OrderStatus.OutOfDelivery: return 'bg-blue-100 text-blue-800';
        case OrderStatus.Pending: return 'bg-yellow-100 text-yellow-800';
        case OrderStatus.Confirmed: return 'bg-indigo-100 text-indigo-800';
        case OrderStatus.Cancelled: return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

const AdminOrders: React.FC = () => {
    const { orders, updateOrderStatus } = useAppContext();

    const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
        updateOrderStatus(orderId, newStatus);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Manage Orders</h1>
                <Link to="/admin" className="flex items-center gap-2 text-primary hover:underline">
                    <Icon name="arrow-left" className="w-4 h-4" />
                    Back to Dashboard
                </Link>
            </div>

            <div className="bg-surface rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-muted">
                    <thead className="text-xs text-on-surface uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Order ID</th>
                            <th scope="col" className="px-6 py-3">Customer ID</th>
                            <th scope="col" className="px-6 py-3">Date</th>
                            <th scope="col" className="px-6 py-3">Total</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order: Order) => (
                            <tr key={order.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-on-surface whitespace-nowrap">#{order.id.substring(6)}</td>
                                <td className="px-6 py-4">{order.userId}</td>
                                <td className="px-6 py-4">{new Date(order.orderDate).toLocaleDateString()}</td>
                                <td className="px-6 py-4">${order.total.toFixed(2)}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <select
                                        value={order.status}
                                        onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2"
                                    >
                                        {Object.values(OrderStatus).map(status => (
                                            <option key={status} value={status}>{status}</option>
                                        ))}
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {orders.length === 0 && <p className="p-6 text-center text-muted">No orders found.</p>}
            </div>
        </div>
    );
};

export default AdminOrders;