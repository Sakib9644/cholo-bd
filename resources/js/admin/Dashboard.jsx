import React, { useState, useEffect } from 'react';
import api from '../api';

export default function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const response = await api.get('/admin/dashboard');
            setStats(response.data);
        } catch (error) {
            console.error('Failed to fetch dashboard:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center py-8">Loading...</div>;

    return (
        <div className="max-w-6xl mx-auto py-6 px-4">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-gray-600 text-sm font-medium">Total Users</h3>
                    <p className="text-3xl font-bold mt-2">{stats?.total_users || 0}</p>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-gray-600 text-sm font-medium">Total Posts</h3>
                    <p className="text-3xl font-bold mt-2">{stats?.total_posts || 0}</p>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-gray-600 text-sm font-medium">Pending Verifications</h3>
                    <p className="text-3xl font-bold text-orange-600 mt-2">{stats?.pending_verifications || 0}</p>
                </div>
            </div>

            {/* Recent Users & Posts */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Recent Users */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-bold mb-4">Recent Users</h2>
                    <div className="space-y-3">
                        {stats?.recent_users?.map(user => (
                            <div key={user.id} className="flex items-center justify-between py-2 border-b">
                                <div>
                                    <p className="font-medium">{user.full_name}</p>
                                    <p className="text-sm text-gray-500">{user.email}</p>
                                </div>
                                {user.is_verified && <span className="text-primary text-sm">✓ Verified</span>}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Posts */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-bold mb-4">Recent Posts</h2>
                    <div className="space-y-3">
                        {stats?.recent_posts?.map(post => (
                            <div key={post.id} className="py-2 border-b">
                                <p className="font-medium">{post.user?.full_name}</p>
                                <p className="text-sm text-gray-600">{post.content.substring(0, 50)}...</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
