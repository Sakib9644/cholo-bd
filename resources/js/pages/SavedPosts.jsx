import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaBookmark } from 'react-icons/fa';
import api from '../api';
import PostCard from '../components/PostCard';

const getSavedPostIds = () => {
    try {
        return JSON.parse(localStorage.getItem('saved_posts') || '[]');
    } catch {
        return [];
    }
};

export default function SavedPosts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadSavedPosts = async () => {
        setLoading(true);
        setError('');

        const ids = getSavedPostIds();
        if (!ids.length) {
            setPosts([]);
            setLoading(false);
            return;
        }

        try {
            const responses = await Promise.all(
                ids.map((id) => api.get(`/posts/${id}`).then((res) => res.data).catch(() => null))
            );
            setPosts(responses.filter(Boolean));
        } catch (err) {
            setError('Failed to load saved posts.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadSavedPosts();
    }, []);

    const handleSaveChange = (postId, saved) => {
        if (!saved) {
            setPosts((prev) => prev.filter((post) => post.id !== postId));
        }
    };

    return (
        <div className="max-w-5xl mx-auto py-6 px-4">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary">
                <FaArrowLeft /> Back to Home
            </Link>

            <div className="mt-4 bg-white rounded-2xl card-soft border border-gray-100 p-6">
                <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        <FaBookmark />
                    </span>
                    <div>
                        <h1 className="text-lg font-semibold text-gray-900">Saved Posts</h1>
                        <p className="text-sm text-gray-500">All the posts you bookmarked.</p>
                    </div>
                </div>
            </div>

            <div className="mt-6">
                {loading && <p className="text-sm text-gray-500">Loading saved posts...</p>}
                {!loading && error && <p className="text-sm text-red-500">{error}</p>}
                {!loading && !error && posts.length === 0 && (
                    <div className="text-center py-8 text-gray-500 bg-white rounded-2xl card-soft border border-gray-100">
                        No saved posts yet.
                    </div>
                )}
                {!loading && !error && posts.length > 0 && (
                    <div className="space-y-6">
                        {posts.map((post) => (
                            <PostCard
                                key={post.id}
                                post={post}
                                onSaveChange={handleSaveChange}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
