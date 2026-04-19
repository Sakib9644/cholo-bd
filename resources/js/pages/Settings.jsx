import React, { useEffect, useState } from 'react';
import {
    FaBell,
    FaCamera,
    FaLock,
    FaMotorcycle,
    FaGraduationCap,
    FaLeaf,
    FaVenus,
    FaChalkboardTeacher,
    FaFlag,
} from 'react-icons/fa';
import api from '../api';

export default function Settings({ user, setUser }) {
    const [activeTab, setActiveTab] = useState('account');
    const [displayName, setDisplayName] = useState('');
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        bio: '',
        city: '',
        phone: '',
        professional_icon: '',
    });
    const [passwordData, setPasswordData] = useState({
        password: '',
        password_confirmation: '',
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [notificationPrefs, setNotificationPrefs] = useState({
        reactions: true,
        comments: true,
        direct: true,
        all: true,
        updates: true,
        hire: false,
    });

    const professionOptions = [
        { label: 'Videographer', icon: FaCamera },
        { label: 'Bike Owner', icon: FaMotorcycle },
        { label: 'Student', icon: FaGraduationCap },
        { label: 'Unemployed', icon: FaLeaf },
        { label: 'Female', icon: FaVenus },
        { label: 'Teacher', icon: FaChalkboardTeacher },
        { label: 'BD Citizen', icon: FaFlag },
    ];

    useEffect(() => {
        const hydrate = async () => {
            try {
                const response = await api.get('/profile');
                const data = response.data || {};
                const fullName = data.full_name || [data.first_name, data.last_name].filter(Boolean).join(' ');

                setDisplayName(fullName || '');
                setFormData((prev) => ({
                    ...prev,
                    username: data.username || '',
                    email: data.email || '',
                    bio: data.bio || '',
                    city: data.city || '',
                    phone: data.phone || '',
                    professional_icon: data.professional_icon || '',
                }));
            } catch (error) {
                console.error('Failed to load profile:', error);
            }
        };

        hydrate();
    }, []);

    useEffect(() => {
        if (!user) return;

        const fullName = user.full_name || [user.first_name, user.last_name].filter(Boolean).join(' ');
        setDisplayName(fullName || '');
        setFormData((prev) => ({
            ...prev,
            username: user.username || '',
            email: user.email || '',
            bio: user.bio || '',
            city: user.city || '',
            phone: user.phone || '',
            professional_icon: user.professional_icon || '',
        }));
    }, [user]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleAccountSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const parts = displayName.trim().split(' ');
        const firstName = parts.shift() || '';
        const lastName = parts.join(' ');

        const payload = {
            first_name: firstName,
            last_name: lastName,
            username: formData.username,
        };

        if (canChangePassword && passwordData.password) {
            payload.password = passwordData.password;
            payload.password_confirmation = passwordData.password_confirmation;
        }

        try {
            const response = await api.put('/profile', payload);
            setUser?.(response.data);
            setSuccess('Account updated successfully!');
            setTimeout(() => setSuccess(''), 3000);
            setPasswordData({ password: '', password_confirmation: '' });
        } catch (error) {
            console.error('Failed to update account:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await api.put('/profile', {
                bio: formData.bio,
                city: formData.city,
                phone: formData.phone,
                professional_icon: formData.professional_icon,
            });
            setUser?.(response.data);
            setSuccess('Profile updated successfully!');
            setTimeout(() => setSuccess(''), 3000);
        } catch (error) {
            console.error('Failed to update profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const Toggle = ({ checked, onChange }) => (
        <button
            type="button"
            onClick={() => onChange(!checked)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                checked ? 'bg-primary' : 'bg-gray-200'
            }`}
        >
            <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    checked ? 'translate-x-6' : 'translate-x-1'
                }`}
            />
        </button>
    );

    const avatarUrl = user?.profile_image || 'https://via.placeholder.com/96';
    const canChangePassword = user?.auth_provider !== 'google';

    return (
        <div className="max-w-3xl mx-auto py-6 px-4">
            <div className="bg-white rounded-2xl shadow-sm p-1.5 flex flex-wrap gap-2">
                {['account', 'profile', 'notifications'].map((tab) => (
                    <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-1.5 rounded-xl text-sm font-medium capitalize transition ${
                            activeTab === tab
                                ? 'bg-gray-100 text-gray-900'
                                : 'text-gray-500 hover:text-gray-900'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {success && (
                <div className="mt-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                    {success}
                </div>
            )}

            {activeTab === 'account' && (
                <div className="mt-5 bg-white rounded-2xl shadow-sm p-5">
                    <h2 className="text-lg font-semibold text-gray-900">Account</h2>
                    <form onSubmit={handleAccountSubmit} className="mt-6 space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
                            <input
                                type="text"
                                value={displayName}
                                onChange={(e) => setDisplayName(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                placeholder="@yourhandle"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input
                                type="email"
                                value={formData.email}
                                disabled
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-400"
                            />
                            <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                        </div>

                        {canChangePassword ? (
                            <>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                                        <input
                                            type="password"
                                            name="password"
                                            value={passwordData.password}
                                            onChange={(e) =>
                                                setPasswordData({ ...passwordData, [e.target.name]: e.target.value })
                                            }
                                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                            placeholder="Minimum 8 characters"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                                        <input
                                            type="password"
                                            name="password_confirmation"
                                            value={passwordData.password_confirmation}
                                            onChange={(e) =>
                                                setPasswordData({ ...passwordData, [e.target.name]: e.target.value })
                                            }
                                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                            placeholder="Re-type password"
                                        />
                                    </div>
                                </div>
                                <p className="text-xs text-gray-400">Leave blank to keep your current password.</p>
                            </>
                        ) : (
                            <div className="bg-amber-50 border border-amber-200 text-amber-700 rounded-lg p-3 text-sm flex items-start gap-3">
                                <FaLock className="mt-0.5" />
                                Password changes are handled via your Google sign-in.
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-primary text-white px-6 py-2 rounded-full hover:bg-opacity-90 disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </form>
                </div>
            )}

            {activeTab === 'profile' && (
                <div className="mt-5 bg-white rounded-2xl shadow-sm p-5 space-y-5">
                    <div className="flex items-center gap-4">
                        <img src={avatarUrl} alt="Profile" className="w-20 h-20 rounded-full object-cover" />
                        <button className="flex items-center gap-2 text-primary text-sm font-semibold">
                            <FaCamera /> Change photo
                        </button>
                    </div>

                    <form onSubmit={handleProfileSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                            <textarea
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary resize-none"
                                rows="4"
                                placeholder="Tell people about yourself..."
                            />
                            <p className="text-xs text-gray-400 text-right">{formData.bio.length}/300</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">Profession Icon</label>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                {professionOptions.map((option) => (
                                    <button
                                        key={option.label}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, professional_icon: option.label })}
                                        className={`flex flex-col items-center gap-2 px-3 py-3 rounded-xl border text-sm ${
                                            formData.professional_icon === option.label
                                                ? 'border-primary text-primary bg-primary/5'
                                                : 'border-gray-200 text-gray-600 hover:border-primary/40'
                                        }`}
                                    >
                                        <option.icon />
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Add a skill</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Add a skill"
                                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                />
                                <button type="button" className="px-4 py-2 rounded-lg bg-primary text-white">
                                    Add
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-primary text-white px-6 py-2 rounded-full hover:bg-opacity-90 disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </form>
                </div>
            )}

            {activeTab === 'notifications' && (
                <div className="mt-5 bg-white rounded-2xl shadow-sm p-5 space-y-4">
                    {[
                        {
                            key: 'reactions',
                            title: 'Reactions on your posts',
                            subtitle: 'When someone reacts to your posts',
                        },
                        {
                            key: 'comments',
                            title: 'Comments',
                            subtitle: 'When someone comments on your posts',
                        },
                        {
                            key: 'direct',
                            title: 'Direct messages',
                            subtitle: 'New messages from other users',
                        },
                        {
                            key: 'all',
                            title: 'Enable all notifications',
                            subtitle: 'Receive all app notifications',
                        },
                        {
                            key: 'updates',
                            title: 'Enable update notifications',
                            subtitle: 'Get notified about platform updates and announcements',
                        },
                        {
                            key: 'hire',
                            title: 'Hire requests',
                            subtitle: 'Requires verification - submit it from the HireSpot page.',
                            disabled: true,
                        },
                    ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between border-b border-gray-100 pb-4">
                            <div>
                                <p className="font-medium text-gray-800">{item.title}</p>
                                <p className="text-sm text-gray-500">{item.subtitle}</p>
                            </div>
                            <div className={item.disabled ? 'opacity-50' : ''}>
                                <Toggle
                                    checked={notificationPrefs[item.key]}
                                    onChange={(value) =>
                                        setNotificationPrefs({ ...notificationPrefs, [item.key]: value })
                                    }
                                />
                            </div>
                        </div>
                    ))}

                    <div className="flex items-center gap-2 text-sm text-gray-500 pt-2">
                        <FaBell /> Notification preferences are saved locally for now.
                    </div>
                </div>
            )}
        </div>
    );
}
