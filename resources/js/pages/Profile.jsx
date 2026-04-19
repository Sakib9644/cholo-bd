import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api';
import PostCard from '../components/PostCard';
import {
    FaArrowLeft,
    FaCamera,
    FaCheckCircle,
    FaChalkboardTeacher,
    FaFlag,
    FaGraduationCap,
    FaLeaf,
    FaLink,
    FaMapMarkerAlt,
    FaMotorcycle,
    FaPen,
    FaStar,
    FaThLarge,
    FaUserPlus,
    FaVenus,
    FaVideo,
} from 'react-icons/fa';

export default function Profile({ currentUser }) {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFollowing, setIsFollowing] = useState(false);
    const [isConnected, setIsConnected] = useState(false);
    const [actionLoading, setActionLoading] = useState({ follow: false, connect: false });
    const [uploadingPhoto, setUploadingPhoto] = useState(false);
    const [photoPreview, setPhotoPreview] = useState('');
    const [photoError, setPhotoError] = useState('');
    const fileInputRef = useRef(null);

    useEffect(() => {
        fetchProfile();
    }, [id]);

    const fetchProfile = async () => {
        try {
            const endpoint = id ? `/users/${id}` : '/profile';
            const response = await api.get(endpoint);
            setProfile(response.data);
            setPosts(response.data.posts || []);
            setIsFollowing(Boolean(response.data.is_following));
            setIsConnected(Boolean(response.data.is_connected));
        } catch (error) {
            console.error('Failed to fetch profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFollow = async () => {
        if (!profile || actionLoading.follow) return;

        setActionLoading(prev => ({ ...prev, follow: true }));
        try {
            const response = await api.post(`/users/${profile.id}/follow`);
            setIsFollowing(Boolean(response.data.is_following));
            setProfile(prev => prev ? { ...prev, followers_count: response.data.followers_count } : prev);
        } catch (error) {
            console.error('Failed to toggle follow:', error);
        } finally {
            setActionLoading(prev => ({ ...prev, follow: false }));
        }
    };

    const handleConnect = async () => {
        if (!profile || actionLoading.connect) return;

        setActionLoading(prev => ({ ...prev, connect: true }));
        try {
            const response = await api.post(`/users/${profile.id}/connect`);
            setIsConnected(Boolean(response.data.is_connected));
        } catch (error) {
            console.error('Failed to toggle connection:', error);
        } finally {
            setActionLoading(prev => ({ ...prev, connect: false }));
        }
    };

    const handlePhotoChange = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const previewUrl = URL.createObjectURL(file);
        setPhotoPreview(previewUrl);
        setPhotoError('');

        const formData = new FormData();
        formData.append('profile_image', file);
        formData.append('_method', 'PUT');

        setUploadingPhoto(true);
        try {
            const response = await api.post('/profile', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setProfile(response.data);
            setPosts(response.data.posts || []);
            setPhotoPreview('');
        } catch (error) {
            console.error('Failed to update profile image:', error);
            setPhotoError('Failed to upload photo. Please try a smaller image.');
        } finally {
            setUploadingPhoto(false);
            event.target.value = '';
        }
    };

    if (loading) return <div className="text-center py-8">Loading...</div>;
    if (!profile) return <div className="text-center py-8">Profile not found</div>;

    const professions = ['Videographer', 'Bike Owner', 'Student', 'Unemployed', 'Female', 'Teacher', 'BD Citizen'];
    const displayName = profile.full_name
        || [profile.first_name, profile.last_name].filter(Boolean).join(' ')
        || 'Community Member';
    const displayUsername = profile.username ? `@${profile.username}` : '@newmember';
    const avatarUrl = photoPreview || profile.profile_image || 'https://via.placeholder.com/120';
    const coverGradient = 'from-primary via-emerald-500 to-teal-400';
    const postsCount = Number.isFinite(profile.posts_count) ? profile.posts_count : posts.length;
    const followersCount = profile.followers_count ?? 0;
    const followingCount = profile.following_count ?? 0;
    const ratingValue = profile.rating ?? 0.0;
    const ratingCount = profile.rating_count ?? 0;
    const isOwner = !id || (currentUser && String(currentUser.id) === String(profile.id));
    const professionIconMap = {
        Videographer: FaVideo,
        'Bike Owner': FaMotorcycle,
        Student: FaGraduationCap,
        Unemployed: FaLeaf,
        Female: FaVenus,
        Teacher: FaChalkboardTeacher,
        'BD Citizen': FaFlag,
    };
    const ProfessionIcon = profile.professional_icon ? professionIconMap[profile.professional_icon] : null;
    const bioText = profile.bio?.trim() || '';
    const taglineItems = bioText
        ? []
        : ['Student', 'fast learner', 'trying to build a better future'];

    return (
        <div className="max-w-5xl mx-auto py-6 px-4">
            {!isOwner && (
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary">
                    <FaArrowLeft /> Back to Feed
                </Link>
            )}

            <div className={`${isOwner ? 'mt-2' : 'mt-4'} bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden`}>
                <div className={`h-24 bg-gradient-to-r ${coverGradient}`}></div>

                <div className="px-5 pb-5 pt-4">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                        <div className="flex items-start gap-4">
                            <div className="relative -mt-10">
                                <img
                                    src={avatarUrl}
                                    alt={displayName}
                                    className="w-24 h-24 rounded-full border-4 border-white shadow-sm object-cover cursor-pointer"
                                    onClick={() => isOwner && fileInputRef.current?.click()}
                                />
                                {isOwner && (
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={uploadingPhoto}
                                        className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow"
                                    >
                                        <FaCamera className="text-sm" />
                                    </button>
                                )}
                                {isOwner && (
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handlePhotoChange}
                                    />
                                )}
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <h1 className="text-2xl font-semibold text-gray-900">{displayName}</h1>
                                    {ProfessionIcon && (
                                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-100 text-emerald-700">
                                            <ProfessionIcon />
                                        </span>
                                    )}
                                    {profile.is_verified && (
                                        <FaCheckCircle className="text-primary" title="Verified" />
                                    )}
                                </div>
                                {bioText ? (
                                    <p className="text-sm text-gray-500 mt-1">{bioText}</p>
                                ) : (
                                    <p className="text-sm text-gray-400 mt-1">Add a short bio from settings.</p>
                                )}
                                {!isOwner && <p className="text-sm text-gray-500">{displayUsername}</p>}

                                {!isOwner && taglineItems.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mt-2">
                                        {taglineItems.map((item, index) => (
                                            <span key={`${item}-${index}`} className="flex items-center gap-1">
                                                <FaStar className="text-amber-400 text-xs" /> {item}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <div className="grid grid-cols-3 gap-6 mt-4 text-center max-w-xs">
                                    <div>
                                        <p className="text-lg font-semibold text-gray-900">{postsCount}</p>
                                        <p className="text-xs text-gray-500">Posts</p>
                                    </div>
                                    <div>
                                        <p className="text-lg font-semibold text-gray-900">{followersCount}</p>
                                        <p className="text-xs text-gray-500">Followers</p>
                                    </div>
                                    <div>
                                        <p className="text-lg font-semibold text-gray-900">{followingCount}</p>
                                        <p className="text-xs text-gray-500">Following</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 mt-3">
                                    <span className="flex items-center gap-1">
                                        <FaMapMarkerAlt className="text-gray-400" />
                                        {profile.city || 'Unknown'}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <FaStar className="text-amber-400" /> {ratingValue} ({ratingCount})
                                    </span>
                                    <span>Trust {ratingValue} (organic followers only)</span>
                                </div>
                                {photoError && (
                                    <p className="text-xs text-red-500 mt-2">{photoError}</p>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center gap-3 lg:pt-4">
                            {isOwner ? (
                                <Link
                                    to="/settings"
                                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary text-white shadow-sm hover:bg-opacity-90"
                                >
                                    <FaPen /> Edit Profile
                                </Link>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        onClick={handleConnect}
                                        disabled={actionLoading.connect}
                                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary text-white shadow-sm hover:bg-opacity-90 disabled:opacity-60"
                                    >
                                        <FaLink /> {isConnected ? 'Connected' : 'Connect'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleFollow}
                                        disabled={actionLoading.follow}
                                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 disabled:opacity-60"
                                    >
                                        <FaUserPlus /> {isFollowing ? 'Following' : 'Follow'}
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                    {!isOwner && profile.professional_icon && (
                        <div className="mt-6 flex flex-wrap gap-3">
                            {professions.map((prof) => {
                                const isActive = profile.professional_icon === prof;
                                return (
                                    <span
                                        key={prof}
                                        className={`px-3 py-1 rounded-full text-xs border ${
                                            isActive
                                                ? 'border-primary text-primary bg-primary/10'
                                                : 'border-gray-200 text-gray-600 bg-gray-50'
                                        }`}
                                    >
                                        {prof}
                                    </span>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-8">
                <div className="flex items-center gap-2 text-gray-700 font-semibold mb-4">
                    <FaThLarge /> Posts
                </div>
                {posts.length > 0 ? (
                    <div className="space-y-6">
                        {posts.map(post => (
                            <PostCard key={post.id} post={post} currentUser={currentUser} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-500 bg-white rounded-2xl card-soft border border-gray-100">
                        No posts yet
                    </div>
                )}
            </div>
        </div>
    );
}
