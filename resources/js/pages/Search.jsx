import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    FaBookmark,
    FaFireAlt,
    FaHandsHelping,
    FaSearch,
    FaUserFriends,
    FaUserTie,
} from 'react-icons/fa';
import api from '../api';
import PostCard from '../components/PostCard';

const TABS = [
    { key: 'all', label: 'All' },
    { key: 'people', label: 'People' },
    { key: 'posts', label: 'Posts' },
];

export default function Search({ user }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [query, setQuery] = useState('');
    const [activeTab, setActiveTab] = useState('all');
    const [people, setPeople] = useState([]);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const q = (params.get('q') || '').trim();
        setSearchTerm(q);
        setQuery(q);
    }, [location.search]);

    useEffect(() => {
        const fetchResults = async () => {
            if (!query) {
                setPeople([]);
                setPosts([]);
                setLoading(false);
                return;
            }

            setLoading(true);
            try {
                if (activeTab === 'people') {
                    const response = await api.get('/users', { params: { search: query } });
                    const payload = response.data?.data ?? response.data;
                    setPeople(Array.isArray(payload) ? payload : []);
                    setPosts([]);
                    return;
                }

                if (activeTab === 'posts') {
                    const response = await api.get('/posts', { params: { search: query } });
                    const payload = response.data?.data ?? [];
                    setPosts(Array.isArray(payload) ? payload : []);
                    setPeople([]);
                    return;
                }

                const [peopleResponse, postsResponse] = await Promise.all([
                    api.get('/users', { params: { search: query } }),
                    api.get('/posts', { params: { search: query } }),
                ]);

                const peoplePayload = peopleResponse.data?.data ?? peopleResponse.data;
                const postPayload = postsResponse.data?.data ?? [];

                setPeople(Array.isArray(peoplePayload) ? peoplePayload : []);
                setPosts(Array.isArray(postPayload) ? postPayload : []);
            } catch (error) {
                console.error('Search failed:', error);
                setPeople([]);
                setPosts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [query, activeTab]);

    const handleSearchSubmit = (event) => {
        event.preventDefault();
        const trimmed = searchTerm.trim();
        const params = new URLSearchParams();

        if (trimmed) {
            params.set('q', trimmed);
        }

        const target = params.toString() ? `/search?${params.toString()}` : '/search';
        navigate(target);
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
    const showPeople = activeTab !== 'posts';
    const showPosts = activeTab !== 'people';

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

                                return (
                                    <Link key={item.label} to={item.to} className={classes}>
                                        <item.icon />
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </aside>

                <main className="space-y-6 lg:max-w-[820px]">
                    <div className="bg-white rounded-2xl card-soft border border-gray-100 p-6">
                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                            <FaSearch className="text-primary" /> Search
                        </div>

                        <form onSubmit={handleSearchSubmit} className="mt-4">
                            <div className="relative">
                                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="search"
                                    placeholder="Search people, posts, and more..."
                                    value={searchTerm}
                                    onChange={(event) => setSearchTerm(event.target.value)}
                                    className="w-full pl-11 pr-4 py-2.5 rounded-full border border-gray-200 bg-gray-50 focus:outline-none focus:border-primary"
                                />
                            </div>
                        </form>

                        <div className="mt-4 inline-flex items-center gap-2 bg-white rounded-full border border-gray-100 p-1">
                            {TABS.map((tab) => (
                                <button
                                    key={tab.key}
                                    type="button"
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`px-4 py-1.5 text-sm rounded-full transition ${
                                        activeTab === tab.key
                                            ? 'bg-primary text-white'
                                            : 'text-gray-600 hover:text-primary'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {!query && (
                        <div className="bg-white rounded-2xl card-soft border border-gray-100 p-6 text-gray-500 text-sm">
                            Type something to start searching.
                        </div>
                    )}

                    {loading && (
                        <div className="bg-white rounded-2xl card-soft border border-gray-100 p-6 text-gray-500 text-sm">
                            Searching...
                        </div>
                    )}

                    {!loading && query && showPeople && (
                        <div className="bg-white rounded-2xl card-soft border border-gray-100 p-6">
                            <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                <FaUserFriends /> People
                            </div>
                            {people.length === 0 ? (
                                <div className="text-sm text-gray-500 mt-4">No people found.</div>
                            ) : (
                                <div className="mt-4 space-y-3">
                                    {people.map((person) => (
                                        <Link
                                            key={person.id}
                                            to={`/profile/${person.id}`}
                                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50"
                                        >
                                            <img
                                                src={person.profile_image || 'https://via.placeholder.com/48'}
                                                alt={person.full_name || 'Community member'}
                                                className="w-11 h-11 rounded-full object-cover"
                                            />
                                            <div>
                                                <p className="font-semibold text-gray-900">
                                                    {person.full_name
                                                        || [person.first_name, person.last_name].filter(Boolean).join(' ')
                                                        || 'Community member'}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {person.username ? `@${person.username}` : 'New member'}
                                                </p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {!loading && query && showPosts && (
                        <div className="space-y-6">
                            <div className="bg-white rounded-2xl card-soft border border-gray-100 p-6">
                                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                    <FaFireAlt /> Posts
                                </div>
                                {posts.length === 0 ? (
                                    <div className="text-sm text-gray-500 mt-4">No posts found.</div>
                                ) : (
                                    <div className="mt-4 space-y-6">
                                        {posts.map((post) => (
                                            <PostCard key={post.id} post={post} currentUser={user} />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
