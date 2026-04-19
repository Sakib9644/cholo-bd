import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBookmark, FaComment, FaEllipsisH, FaShare, FaThumbsUp } from 'react-icons/fa';
import api from '../api';

const getSavedPostIds = () => {
    try {
        return JSON.parse(localStorage.getItem('saved_posts') || '[]');
    } catch {
        return [];
    }
};

const setSavedPostIds = (ids) => {
    localStorage.setItem('saved_posts', JSON.stringify(ids));
};

export default function PostCard({ post, onDelete, currentUser, onSaveChange }) {
    const [liked, setLiked] = useState(false);
    const [likes, setLikes] = useState(post.likes?.length || 0);
    const [showComments, setShowComments] = useState(false);
    const [comments, setComments] = useState(Array.isArray(post.comments) ? post.comments : []);
    const [commentText, setCommentText] = useState('');
    const [commenting, setCommenting] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isSaved, setIsSaved] = useState(false);

    const toggleLike = async () => {
        try {
            await api.post(`/posts/${post.id}/like`);
            setLiked(!liked);
            setLikes(liked ? likes - 1 : likes + 1);
        } catch (error) {
            console.error('Failed to toggle like:', error);
        }
    };

    const handleAddComment = async (event) => {
        event.preventDefault();
        const trimmed = commentText.trim();
        if (!trimmed) return;

        setCommenting(true);
        try {
            const response = await api.post(`/posts/${post.id}/comments`, {
                content: trimmed,
            });
            setComments((prev) => [...prev, response.data]);
            setCommentText('');
            setShowComments(true);
        } catch (error) {
            console.error('Failed to add comment:', error);
        } finally {
            setCommenting(false);
        }
    };

    useEffect(() => {
        const ids = getSavedPostIds();
        setIsSaved(ids.includes(post.id));
    }, [post.id]);

    const handleToggleSave = () => {
        const ids = getSavedPostIds();
        let updated = ids;

        if (ids.includes(post.id)) {
            updated = ids.filter((id) => id !== post.id);
            setIsSaved(false);
            onSaveChange?.(post.id, false);
        } else {
            updated = [...ids, post.id];
            setIsSaved(true);
            onSaveChange?.(post.id, true);
        }

        setSavedPostIds(updated);
        setMenuOpen(false);
    };

    const authorName = post.user?.full_name || post.user?.username || 'User';
    const authorUsername = post.user?.full_name && post.user?.username ? `@${post.user.username}` : '';
    const authorAvatar = post.user?.profile_image || 'https://via.placeholder.com/48';
    const authorProfileLink = post.user?.id ? `/profile/${post.user.id}` : null;
    const postDate = post.created_at ? new Date(post.created_at).toLocaleDateString() : 'Just now';
    const commentCount = comments.length;
    const commenterAvatar = currentUser?.profile_image || 'https://via.placeholder.com/32';

    return (
        <div className="bg-white rounded-2xl card-soft border border-gray-100 p-6 space-y-4">
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    {authorProfileLink ? (
                        <Link to={authorProfileLink} className="flex items-center gap-3">
                            <img
                                src={authorAvatar}
                                alt={authorName}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="font-semibold text-gray-900">{authorName}</h3>
                                    {authorUsername && (
                                        <span className="text-xs text-gray-400">{authorUsername}</span>
                                    )}
                                </div>
                                <p className="text-xs text-gray-500">{postDate}</p>
                            </div>
                        </Link>
                    ) : (
                        <>
                            <img
                                src={authorAvatar}
                                alt={authorName}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="font-semibold text-gray-900">{authorName}</h3>
                                    {authorUsername && (
                                        <span className="text-xs text-gray-400">{authorUsername}</span>
                                    )}
                                </div>
                                <p className="text-xs text-gray-500">{postDate}</p>
                            </div>
                        </>
                    )}
                </div>
                <div className="relative">
                    <button
                        className="text-gray-400 hover:text-gray-600"
                        onClick={() => setMenuOpen((prev) => !prev)}
                    >
                        <FaEllipsisH />
                    </button>
                    {menuOpen && (
                        <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-10">
                            <button
                                type="button"
                                onClick={handleToggleSave}
                                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                <FaBookmark className={isSaved ? 'text-primary' : 'text-gray-400'} />
                                {isSaved ? 'Remove saved' : 'Save post'}
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div>
                <p className="text-gray-700 leading-relaxed">{post.content}</p>
                {post.image && (
                    <img
                        src={post.image}
                        alt="Post"
                        className="w-full rounded-xl mt-3 max-h-96 object-cover"
                    />
                )}
            </div>

            <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{likes} likes</span>
                <span>{commentCount} comments</span>
            </div>

            <div className="flex gap-4 border-t border-gray-100 pt-3">
                <button
                    onClick={toggleLike}
                    className={`flex items-center gap-2 flex-1 justify-center py-2 rounded-lg text-sm ${
                        liked ? 'text-primary' : 'text-gray-600 hover:text-primary'
                    }`}
                >
                    <FaThumbsUp /> Like
                </button>
                <button
                    onClick={() => setShowComments((prev) => !prev)}
                    className="flex items-center gap-2 flex-1 justify-center text-gray-600 hover:text-primary rounded-lg text-sm py-2"
                >
                    <FaComment /> Comment
                </button>
                <button className="flex items-center gap-2 flex-1 justify-center text-gray-600 hover:text-primary rounded-lg text-sm py-2">
                    <FaShare /> Share
                </button>
            </div>

            {showComments && (
                <div className="border-t border-gray-100 pt-4 space-y-4">
                    <form onSubmit={handleAddComment} className="flex items-center gap-3">
                        <img
                            src={commenterAvatar}
                            alt="Your profile"
                            className="w-9 h-9 rounded-full object-cover"
                        />
                        <input
                            type="text"
                            value={commentText}
                            onChange={(event) => setCommentText(event.target.value)}
                            placeholder="Write a comment..."
                            className="flex-1 px-4 py-2 rounded-full border border-gray-200 bg-gray-50 focus:outline-none focus:border-primary"
                        />
                        <button
                            type="submit"
                            disabled={commenting || !commentText.trim()}
                            className="px-4 py-2 rounded-full bg-primary text-white text-sm disabled:opacity-50"
                        >
                            {commenting ? 'Sending...' : 'Send'}
                        </button>
                    </form>

                    <div className="space-y-3">
                        {comments.length > 0 ? (
                            comments.map((comment) => {
                                const commentAuthor = comment.user?.full_name || comment.user?.username || 'User';
                                const commentAvatar = comment.user?.profile_image || 'https://via.placeholder.com/32';
                                const commentProfileLink = comment.user?.id
                                    ? `/profile/${comment.user.id}`
                                    : null;

                                return (
                                    <div key={comment.id} className="flex items-start gap-3">
                                        {commentProfileLink ? (
                                            <Link to={commentProfileLink} className="flex-shrink-0">
                                                <img
                                                    src={commentAvatar}
                                                    alt={commentAuthor}
                                                    className="w-9 h-9 rounded-full object-cover"
                                                />
                                            </Link>
                                        ) : (
                                            <img
                                                src={commentAvatar}
                                                alt={commentAuthor}
                                                className="w-9 h-9 rounded-full object-cover"
                                            />
                                        )}
                                        <div className="bg-gray-50 border border-gray-100 rounded-2xl px-4 py-2 flex-1">
                                            {commentProfileLink ? (
                                                <Link to={commentProfileLink} className="text-sm font-semibold text-gray-800">
                                                    {commentAuthor}
                                                </Link>
                                            ) : (
                                                <p className="text-sm font-semibold text-gray-800">{commentAuthor}</p>
                                            )}
                                            <p className="text-sm text-gray-600">{comment.content}</p>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <p className="text-sm text-gray-400">No comments yet.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
