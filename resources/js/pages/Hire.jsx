import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaCamera, FaCheckCircle, FaIdCard } from 'react-icons/fa';
import api from '../api';

export default function Hire({ currentUser }) {
    const [user, setUser] = useState(currentUser || null);
    const [verification, setVerification] = useState(null);
    const [loading, setLoading] = useState(true);
    const [nidFile, setNidFile] = useState(null);
    const [selfieFile, setSelfieFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        setUser(currentUser || null);
    }, [currentUser]);

    useEffect(() => {
        let active = true;

        const load = async () => {
            try {
                const [profileResponse, verificationResponse] = await Promise.all([
                    api.get('/profile'),
                    api.get('/verification'),
                ]);

                if (!active) return;

                setUser(profileResponse.data);
                setVerification(verificationResponse.data || null);
            } catch (err) {
                console.error('Failed to load hire data:', err);
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        load();

        return () => {
            active = false;
        };
    }, []);

    const isVerified = Boolean(user?.is_verified);
    const status = verification?.status || null;
    const hasPending = status === 'pending';
    const isRejected = status === 'rejected';
    const formDisabled = submitting || hasPending;

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setSuccess('');

        if (!nidFile || !selfieFile) {
            setError('Please upload both photos to continue.');
            return;
        }

        setSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('nid_photo', nidFile);
            formData.append('selfie_with_nid', selfieFile);

            const response = await api.post('/verification', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            setVerification(response.data);
            setSuccess('Submitted for verification. Please wait for approval.');
        } catch (err) {
            console.error('Verification failed:', err);
            setError('Failed to submit verification. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="text-center py-10 text-gray-500">Loading...</div>;
    }

    if (!isVerified) {
        return (
            <div className="max-w-4xl mx-auto py-8 px-4">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary">
                    <FaArrowLeft /> Back to Home
                </Link>

                <div className="mt-6 max-w-xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center gap-3">
                        <span className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                            <FaCheckCircle className="text-lg" />
                        </span>
                        <div>
                            <h1 className="text-xl font-semibold text-gray-900">Get Verified</h1>
                            <p className="text-sm text-gray-500">Build trust in your community</p>
                        </div>
                    </div>

                    <p className="text-sm text-gray-600 mt-4">
                        Upload a photo of your National ID (NID) and a selfie holding the ID. This helps us verify your identity.
                    </p>

                    {hasPending && (
                        <div className="mt-4 rounded-lg bg-amber-50 text-amber-700 text-sm px-3 py-2">
                            Your verification is pending review.
                        </div>
                    )}

                    {isRejected && (
                        <div className="mt-4 rounded-lg bg-red-50 text-red-600 text-sm px-3 py-2">
                            Your verification was rejected. Please submit clear photos to try again.
                        </div>
                    )}

                    {error && (
                        <div className="mt-4 rounded-lg bg-red-50 text-red-600 text-sm px-3 py-2">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="mt-4 rounded-lg bg-emerald-50 text-emerald-700 text-sm px-3 py-2">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <FaIdCard className="text-gray-400" /> NID / ID document photo
                            </label>
                            <label className={`mt-2 inline-flex items-center gap-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm ${formDisabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}>
                                <span className="font-medium text-emerald-700">Choose File</span>
                                <span className="text-gray-500 text-xs">
                                    {nidFile?.name || 'No file chosen'}
                                </span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    disabled={formDisabled}
                                    onChange={(event) => setNidFile(event.target.files?.[0] || null)}
                                />
                            </label>
                        </div>

                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <FaCamera className="text-gray-400" /> Selfie with ID
                            </label>
                            <label className={`mt-2 inline-flex items-center gap-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm ${formDisabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}>
                                <span className="font-medium text-emerald-700">Choose File</span>
                                <span className="text-gray-500 text-xs">
                                    {selfieFile?.name || 'No file chosen'}
                                </span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    disabled={formDisabled}
                                    onChange={(event) => setSelfieFile(event.target.files?.[0] || null)}
                                />
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={formDisabled}
                            className="w-full mt-2 px-5 py-3 rounded-xl bg-emerald-300 text-emerald-900 font-semibold hover:bg-emerald-200 disabled:opacity-60"
                        >
                            {hasPending ? 'Submitted for verification' : (submitting ? 'Submitting...' : 'Submit for verification')}
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-6 px-4">
            <div className="bg-white rounded-lg shadow p-8">
                <h1 className="text-3xl font-bold mb-2">Hire</h1>
                <p className="text-gray-600">Post freelance jobs and find skilled professionals</p>

                <div className="mt-8 grid md:grid-cols-2 gap-6">
                    <div className="border rounded-lg p-6">
                        <h2 className="text-xl font-semibold mb-2">Post a Job</h2>
                        <p className="text-gray-600 mb-4">Hire talented professionals from our community</p>
                        <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90">
                            Post Job
                        </button>
                    </div>

                    <div className="border rounded-lg p-6">
                        <h2 className="text-xl font-semibold mb-2">Browse Jobs</h2>
                        <p className="text-gray-600 mb-4">Find opportunities posted by community members</p>
                        <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90">
                            Browse Jobs
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
