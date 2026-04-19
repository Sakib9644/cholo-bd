import React, { useEffect, useState } from 'react';
import { FaMapMarkerAlt, FaSearch, FaUserCheck, FaPhoneAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import api from '../api';

export default function HireNearby() {
    const [people, setPeople] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [city, setCity] = useState('');

    const fetchPeople = async (params = {}) => {
        setLoading(true);
        setError('');
        try {
            const response = await api.get('/users', { params });
            const payload = response.data?.data ?? response.data;
            setPeople(Array.isArray(payload) ? payload : []);
        } catch (err) {
            setError('Failed to load nearby people.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPeople();
    }, []);

    const handleFilter = (event) => {
        event.preventDefault();
        fetchPeople({ search, city });
    };

    return (
        <div className="max-w-7xl mx-auto py-6 px-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900">Hire Nearby People</h1>
                        <p className="text-sm text-gray-500">Find skilled community members close to your location.</p>
                    </div>
                    <Link
                        to="/hire"
                        className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-primary text-white hover:bg-opacity-90"
                    >
                        Post a Hire Request
                    </Link>
                </div>

                <form onSubmit={handleFilter} className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name, skill"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:border-primary"
                        />
                    </div>
                    <div className="relative">
                        <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="City"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:border-primary"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full md:w-auto px-6 py-2 rounded-lg bg-primary text-white hover:bg-opacity-90"
                    >
                        Find People
                    </button>
                </form>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {loading && (
                    <div className="col-span-full text-center text-gray-500 py-10">Loading people...</div>
                )}
                {!loading && error && (
                    <div className="col-span-full text-center text-red-500 py-10">{error}</div>
                )}
                {!loading && !error && people.length === 0 && (
                    <div className="col-span-full text-center text-gray-500 py-10">
                        No nearby people found. Try another city or keyword.
                    </div>
                )}
                {!loading && !error && people.map((person) => (
                    <div key={person.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <img
                                    src={person.profile_image || 'https://via.placeholder.com/64'}
                                    alt={person.full_name || 'Community member'}
                                    className="w-14 h-14 rounded-full object-cover"
                                />
                                <div>
                                    <p className="font-semibold text-gray-900">
                                        {person.full_name || [person.first_name, person.last_name].filter(Boolean).join(' ') || 'Community member'}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {person.username ? `@${person.username}` : 'New member'}
                                    </p>
                                </div>
                            </div>
                            {person.is_verified && (
                                <span className="inline-flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                                    <FaUserCheck /> Verified
                                </span>
                            )}
                        </div>

                        <div className="mt-4 space-y-2 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                                <FaMapMarkerAlt className="text-gray-400" />
                                {person.city || 'Nearby'}
                            </div>
                            {person.phone && (
                                <div className="flex items-center gap-2">
                                    <FaPhoneAlt className="text-gray-400" />
                                    {person.phone}
                                </div>
                            )}
                        </div>

                        {person.skills && person.skills.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {person.skills.slice(0, 3).map((skill) => (
                                    <span
                                        key={skill.id}
                                        className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full"
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="mt-5 flex items-center gap-3">
                            <Link
                                to={`/profile/${person.id}`}
                                className="flex-1 text-center px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
                            >
                                View Profile
                            </Link>
                            <button className="flex-1 px-4 py-2 rounded-lg bg-primary text-white hover:bg-opacity-90">
                                Hire
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
