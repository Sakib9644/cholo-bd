import React, { useState, useEffect } from 'react';
import { FaComments, FaSearch } from 'react-icons/fa';
import api from '../api';

export default function Messages() {
    const [conversations, setConversations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const response = await api.get('/messages');
            setConversations(response.data.data);
        } catch (error) {
            console.error('Failed to fetch messages:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center py-8">Loading...</div>;

    return (
        <div className="max-w-6xl mx-auto py-6 px-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 grid grid-cols-12 min-h-[520px]">
                <aside className="col-span-12 md:col-span-4 border-r border-gray-100 p-5">
                    <div className="flex items-center gap-2 text-gray-800 font-semibold">
                        <FaComments />
                        Tong
                    </div>
                    <div className="relative mt-4">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search conversations..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:border-primary"
                        />
                    </div>

                    <div className="mt-4 space-y-2">
                        {conversations.length > 0 ? (
                            conversations.map((msg) => (
                                <button key={msg.id} className="w-full text-left p-3 rounded-xl hover:bg-gray-50">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={msg.sender?.profile_image || 'https://via.placeholder.com/50'}
                                            alt={msg.sender?.full_name}
                                            className="w-12 h-12 rounded-full object-cover"
                                        />
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-sm">{msg.sender?.full_name}</h3>
                                            <p className="text-xs text-gray-500 truncate">
                                                {msg.content.substring(0, 50)}...
                                            </p>
                                        </div>
                                        <span className="text-xs text-gray-400">
                                            {new Date(msg.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                </button>
                            ))
                        ) : (
                            <div className="text-center text-gray-400 py-10 text-sm">
                                No conversations yet
                                <div className="text-xs mt-2">Connect with someone to start chatting</div>
                            </div>
                        )}
                    </div>
                </aside>

                <section className="col-span-12 md:col-span-8 p-6 flex flex-col items-center justify-center text-gray-400">
                    <FaComments className="text-4xl mb-3" />
                    <p className="text-sm">Select a conversation to start chatting</p>
                </section>
            </div>
        </div>
    );
}
