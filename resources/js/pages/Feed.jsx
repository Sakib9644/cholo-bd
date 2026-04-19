import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    FaSearch,
    FaUserFriends,
    FaHandsHelping,
    FaFireAlt,
    FaUserTie,
    FaBookmark,
} from 'react-icons/fa';
import api from '../api';
import PostCard from '../components/PostCard';

export default function Feed({ user }) {
    const location = useLocation();
    const [posts, setPosts] = useState([]);
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const searchQuery = useMemo(() => {
        const params = new URLSearchParams(location.search);
        return (params.get('q') || '').trim();
    }, [location.search]);

    useEffect(() => {
        fetchPosts(searchQuery);
    }, [searchQuery]);

    const fetchPosts = async (search = '') => {
        try {
            const params = {};
            if (search) {
                params.search = search;
            }

            const response = await api.get('/posts', { params });
            setPosts(response.data.data);
        } catch (error) {
            console.error('Failed to fetch posts:', error);
        }
    };

    const handleCreatePost = async (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        setLoading(true);
        try {
            const response = await api.post('/posts', { content });
            setPosts([response.data, ...posts]);
            setContent('');
        } catch (error) {
            console.error('Failed to create post:', error);
        } finally {
            setLoading(false);
        }
    };

    const sidebarItems = [
        { label: 'Search', icon: FaSearch, to: '/search' },
        { label: 'Hire Nearby People', icon: FaUserFriends, to: '/hire-nearby' },
        { label: 'Help Requests', icon: FaHandsHelping, to: '/bhai-help' },
        { label: 'Trending Posts', icon: FaFireAlt, to: '/' },
        { label: 'Hire Someone', icon: FaUserTie, to: '/hire' },
        { label: 'Saved Posts', icon: FaBookmark, to: '/saved-posts' },
    ];

    const displayName = user?.full_name || user?.username || 'User';
    const username = user?.full_name && user?.username ? `@${user.username}` : '';
    const avatarUrl = user?.profile_image || 'https://via.placeholder.com/64';

    return (
        <div className="max-w-[1180px] mx-auto py-6 px-4">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-8 lg:gap-10">
                <aside className="space-y-5">
                    <div className="bg-white rounded-2xl card-soft border border-gray-100 p-6">
                        <div className="flex items-center gap-3">
                            <img
                                src={avatarUrl}
                                alt={displayName}
                                className="w-14 h-14 rounded-full object-cover"
                            />
                            <div>
                                <p className="font-semibold text-gray-900">{displayName}</p>
                                <p className="text-xs text-gray-500">{username}</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center mt-4">
                            <div>
                                <p className="font-semibold text-gray-900">0</p>
                                <p className="text-xs text-gray-500">Posts</p>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">0</p>
                                <p className="text-xs text-gray-500">Following</p>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">0</p>
                                <p className="text-xs text-gray-500">Followers</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl card-soft border border-gray-100 p-6">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Navigation</p>
                        <div className="mt-3 space-y-1">
                            {sidebarItems.map((item) => {
                                const isActive = item.to && location.pathname === item.to;

                                const classes = `w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                                    isActive
                                        ? 'bg-primary/10 text-primary'
                                        : 'text-gray-600 hover:bg-gray-50'
                                }`;

                                if (item.to) {
                                    return (
                                        <Link key={item.label} to={item.to} className={classes}>
                                            <item.icon />
                                            {item.label}
                                        </Link>
                                    );
                                }

                                return (
                                    <button key={item.label} type="button" className={classes}>
                                        <item.icon />
                                        {item.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </aside>

                <main className="space-y-7 lg:max-w-[780px]">
                    <div className="bg-white rounded-2xl card-soft border border-gray-100 p-6">
                        <form onSubmit={handleCreatePost} className="space-y-3">
                            <div className="flex items-center gap-3">
                                <img
                                    src={avatarUrl}
                                    alt={displayName}
                                    className="w-10 h-10 rounded-full object-cover"
                                />
                                <input
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    placeholder="What's on your mind?"
                                    className="flex-1 px-4 py-3 rounded-full border border-gray-200 bg-gray-50 focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={loading || !content.trim()}
                                    className="bg-primary text-white px-5 py-2 rounded-full hover:bg-opacity-90 disabled:opacity-50"
                                >
                                    {loading ? 'Posting...' : 'Post'}
                                </button>
                            </div>
                        </form>
                    </div>

                    <div>
                        {posts.length > 0 ? (
                            <div className="space-y-6">
                                {posts.map(post => (
                                    <PostCard key={post.id} post={post} currentUser={user} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500 bg-white rounded-2xl card-soft border border-gray-100">
                                {searchQuery
                                    ? `No posts found for "${searchQuery}".`
                                    : 'No posts yet. Be the first to post!'}
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
