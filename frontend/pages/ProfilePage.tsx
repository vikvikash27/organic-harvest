
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Order, OrderStatus, Subscription, SubscriptionFrequency, Product } from '../types';
import Icon from '../components/common/Icon';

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

const OrderCard: React.FC<{ order: Order }> = ({ order }) => (
    <div className="bg-white rounded-lg shadow-sm p-4 border">
        <div className="flex justify-between items-start mb-3">
            <div>
                <p className="font-semibold text-on-surface">Order #{order.id.split('_')[1]}</p>
                <p className="text-sm text-muted">{new Date(order.orderDate).toLocaleDateString()}</p>
            </div>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                {order.status}
            </span>
        </div>
        <div className="space-y-2 text-sm">
            {order.items.map(item => (
                <div key={item.id} className="flex justify-between">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="text-muted">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            ))}
        </div>
        <div className="border-t mt-3 pt-2 flex justify-between items-center">
            <p className="font-semibold">Total: ${order.total.toFixed(2)}</p>
            {order.subscription && (
                <span className="text-xs font-medium bg-purple-100 text-purple-800 px-2 py-1 rounded-full">{order.subscription.frequency} Subscription</span>
            )}
        </div>
    </div>
);

const SubscriptionCard: React.FC<{ sub: Subscription; products: Product[] }> = ({ sub, products }) => {
    const getProductName = (productId: string) => {
        const product = products.find(p => p.id === productId);
        return product ? product.name : 'Unknown Product';
    };

    return (
        <div className="bg-white rounded-lg shadow-sm p-4 border">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <p className="font-semibold text-on-surface">{sub.frequency} Subscription</p>
                    <p className="text-sm text-muted">Next Delivery: {new Date(sub.nextDelivery).toLocaleDateString()}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${sub.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {sub.isActive ? 'Active' : 'Paused'}
                </span>
            </div>
             <div className="space-y-1 text-sm mb-3">
                <p className="font-medium text-muted">Items:</p>
                {sub.items.map(item => (
                     <p key={item.productId} className="pl-2">- {getProductName(item.productId)} x {item.quantity}</p>
                ))}
            </div>
            <button className="text-sm text-red-600 hover:underline">Cancel Subscription</button>
        </div>
    );
};


const ProfilePage: React.FC = () => {
  const { user, orders, subscriptions, products } = useAppContext();

  if (!user) return null;

  return (
    <div>
        <h1 className="text-3xl font-bold mb-6">My Profile</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <div className="bg-surface rounded-lg shadow-md p-6 sticky top-24">
                    <Icon name="user" className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h2 className="text-2xl font-semibold text-center">{user.name}</h2>
                    <p className="text-muted text-center mb-6">{user.phone}</p>
                    <div className="space-y-3 text-sm">
                        <div className="flex items-start">
                           <p className="text-muted w-20">Address:</p>
                           <p className="font-medium flex-1">{user.address}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="lg:col-span-2 space-y-8">
                <div>
                    <h2 className="text-2xl font-semibold mb-4">Active Subscriptions</h2>
                    {subscriptions.length > 0 ? (
                        <div className="space-y-4">
                            {subscriptions.map(sub => <SubscriptionCard key={sub.id} sub={sub} products={products} />)}
                        </div>
                    ) : (
                        <p className="text-muted">You have no active subscriptions.</p>
                    )}
                </div>
                <div>
                    <h2 className="text-2xl font-semibold mb-4">Order History</h2>
                    {orders.length > 0 ? (
                        <div className="space-y-4">
                            {orders.map(order => <OrderCard key={order.id} order={order} />)}
                        </div>
                    ) : (
                        <p className="text-muted">You haven't placed any orders yet.</p>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
};

export default ProfilePage;