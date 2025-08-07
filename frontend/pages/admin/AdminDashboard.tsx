
import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../hooks/useAppContext';
import { OrderStatus } from '../../types';
import Icon from '../../components/common/Icon';

const StatCard: React.FC<{ title: string; value: string | number; icon: string; color: string }> = ({ title, value, icon, color }) => (
    <div className={`bg-surface p-6 rounded-lg shadow-md flex items-center gap-4 border-l-4 ${color}`}>
        <Icon name={icon} className="w-8 h-8 text-muted" />
        <div>
            <p className="text-muted text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold text-on-surface">{value}</p>
        </div>
    </div>
);

const AdminDashboard: React.FC = () => {
  const { orders, products, subscriptions } = useAppContext();
  
  const totalRevenue = orders.reduce((sum, order) => order.status === OrderStatus.Delivered ? sum + order.total : sum, 0);
  const pendingOrders = orders.filter(o => o.status === OrderStatus.Pending || o.status === OrderStatus.Confirmed).length;
  const lowStockItems = products.filter(p => p.stock < 20).length;

  return (
    <div>
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} icon="cart" color="border-green-500" />
            <StatCard title="Pending Orders" value={pendingOrders} icon="cart" color="border-yellow-500" />
            <StatCard title="Active Subscriptions" value={subscriptions.length} icon="user" color="border-blue-500" />
            <StatCard title="Low Stock Items" value={lowStockItems} icon="x" color="border-red-500" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/admin/orders" className="block bg-surface p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center">
                <Icon name="cart" className="w-12 h-12 text-primary mx-auto mb-4"/>
                <h2 className="text-xl font-semibold">Manage Orders</h2>
                <p className="text-muted text-sm mt-1">View, track, and update order statuses.</p>
            </Link>
             <Link to="/admin/products" className="block bg-surface p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center">
                <Icon name="plus" className="w-12 h-12 text-primary mx-auto mb-4"/>
                <h2 className="text-xl font-semibold">Manage Products</h2>
                <p className="text-muted text-sm mt-1">Add, edit, and update inventory.</p>
            </Link>
             <Link to="/admin/users" className="block bg-surface p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center">
                <Icon name="user" className="w-12 h-12 text-primary mx-auto mb-4"/>
                <h2 className="text-xl font-semibold">Manage Users</h2>
                <p className="text-muted text-sm mt-1">View customer and subscription details.</p>
            </Link>
        </div>
    </div>
  );
};

export default AdminDashboard;