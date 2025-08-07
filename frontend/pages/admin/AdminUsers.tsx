
import React from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import { Subscription } from '../../types';
import Icon from '../../components/common/Icon';
import { Link } from 'react-router-dom';

const AdminUsers: React.FC = () => {
    // In a real app, you'd fetch all users. We'll use subscription data as a proxy for active users.
    const { subscriptions } = useAppContext();
    const uniqueUserIds = [...new Set(subscriptions.map(s => s.userId))];

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Manage Users & Subscriptions</h1>
                <Link to="/admin" className="flex items-center gap-2 text-primary hover:underline">
                    <Icon name="arrow-left" className="w-4 h-4" />
                    Back to Dashboard
                </Link>
            </div>

            <div className="bg-surface rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-muted">
                    <thead className="text-xs text-on-surface uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">User ID</th>
                            <th scope="col" className="px-6 py-3">Active Subscriptions</th>
                            <th scope="col" className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {uniqueUserIds.map((userId) => {
                            const userSubscriptions = subscriptions.filter(s => s.userId === userId);
                            return (
                                <tr key={userId} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-on-surface">{userId}</td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            {userSubscriptions.map(sub => (
                                                <div key={sub.id} className={`text-xs font-medium px-2 py-1 rounded-full inline-block mr-2 ${sub.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                                    {sub.frequency} - {sub.items.length} items
                                                </div>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button className="font-medium text-primary hover:underline">View Details</button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {uniqueUserIds.length === 0 && <p className="p-6 text-center text-muted">No users with subscriptions found.</p>}
            </div>
        </div>
    );
};

export default AdminUsers;