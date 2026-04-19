import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    FaHome,
    FaQuestionCircle,
    FaComments,
    FaTools,
    FaBell,
    FaUser,
    FaCog,
    FaSignOutAlt,
    FaBars,
    FaSearch,
    FaChevronDown,
} from 'react-icons/fa';
import api from '../api';

export default function Navbar({ user, onLogout }) {
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = React.useState(false);
    const [profileOpen, setProfileOpen] = React.useState(false);
    const [searchTerm, setSearchTerm] = React.useState('');
    const profileRef = React.useRef(null);
    const menuButtonRef = React.useRef(null);
    const menuPanelRef = React.useRef(null);

    const displayName = user?.full_name || 'Your Account';
    const avatarUrl = user?.profile_image || 'https://via.placeholder.com/40';

    const handleLogout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            console.error('Logout failed:', error);
        } finally {
            onLogout();
            navigate('/login');
        }
    };

    React.useEffect(() => {
        const params = new URLSearchParams(location.search);
        setSearchTerm(params.get('q') || '');
    }, [location.search]);

    React.useEffect(() => {
        const handleOutsideClick = (event) => {
            const profileClicked = profileRef.current?.contains(event.target);
            const menuButtonClicked = menuButtonRef.current?.contains(event.target);
            const menuPanelClicked = menuPanelRef.current?.contains(event.target);

            if (profileOpen && !profileClicked) {
                setProfileOpen(false);
            }

            if (menuOpen && !menuButtonClicked && !menuPanelClicked) {
                setMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('touchstart', handleOutsideClick);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('touchstart', handleOutsideClick);
        };
    }, [menuOpen, profileOpen]);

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

    return (
        <nav className="bg-white border-b sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-5">
                <Link to="/" className="flex items-center gap-2 font-semibold text-lg text-primary">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                        C
                    </div>
                    <span className="hidden sm:inline">CHOLO BD</span>
                </Link>

                <div className="hidden md:flex flex-none w-full max-w-[220px]">
                    <form onSubmit={handleSearchSubmit} className="relative w-full">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="search"
                            placeholder="Search CHOLOBD..."
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            className="w-full pl-10 pr-4 py-1.5 text-sm rounded-full border border-gray-200 bg-gray-50 focus:outline-none focus:border-primary"
                        />
                    </form>
                </div>

                <div className="hidden lg:flex flex-1 items-center justify-center gap-7">
                    <Link to="/" className="flex flex-col items-center text-gray-400 hover:text-gray-600">
                        <FaHome className="text-[15px]" />
                        <span className="text-[11px] mt-1">Home</span>
                    </Link>
                    <Link to="/bhai-help" className="flex flex-col items-center text-gray-400 hover:text-gray-600">
                        <FaQuestionCircle className="text-[15px]" />
                        <span className="text-[11px] mt-1">BhaiHelp</span>
                    </Link>
                    <Link to="/messages" className="flex flex-col items-center text-gray-400 hover:text-gray-600">
                        <FaComments className="text-[15px]" />
                        <span className="text-[11px] mt-1">Tong</span>
                    </Link>
                    <Link to="/hire" className="flex flex-col items-center text-gray-400 hover:text-gray-600">
                        <FaTools className="text-[15px]" />
                        <span className="text-[11px] mt-1">Hire</span>
                    </Link>
                    <Link to="/settings" className="flex flex-col items-center text-gray-400 hover:text-gray-600">
                        <FaBell className="text-[15px]" />
                        <span className="text-[11px] mt-1">Updates</span>
                    </Link>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="lg:hidden p-2 text-gray-600 hover:text-primary"
                        aria-label="Open menu"
                        ref={menuButtonRef}
                    >
                        <FaBars />
                    </button>

                    <div className="relative" ref={profileRef}>
                        <button
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="flex items-center gap-2 rounded-full border border-gray-200 px-2 py-1 hover:bg-gray-50"
                        >
                            <img src={avatarUrl} alt={displayName} className="w-8 h-8 rounded-full object-cover" />
                            <span className="hidden md:inline text-sm font-medium text-gray-700">{displayName}</span>
                            <FaChevronDown className="text-gray-400" />
                        </button>

                        {profileOpen && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 p-2">
                                <Link to="/profile" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-gray-50">
                                    <FaUser className="text-gray-500" />
                                    View profile
                                </Link>
                                <Link to="/settings" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-gray-50">
                                    <FaCog className="text-gray-500" />
                                    Settings
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50"
                                >
                                    <FaSignOutAlt />
                                    Log out
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {menuOpen && (
                <div className="lg:hidden border-t bg-white px-4 py-3" ref={menuPanelRef}>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                        <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-primary">
                            <FaHome /> Home
                        </Link>
                        <Link to="/bhai-help" className="flex items-center gap-2 text-gray-600 hover:text-primary">
                            <FaQuestionCircle /> BhaiHelp
                        </Link>
                        <Link to="/messages" className="flex items-center gap-2 text-gray-600 hover:text-primary">
                            <FaComments /> Tong
                        </Link>
                        <Link to="/hire" className="flex items-center gap-2 text-gray-600 hover:text-primary">
                            <FaTools /> Hire
                        </Link>
                        <Link to="/settings" className="flex items-center gap-2 text-gray-600 hover:text-primary">
                            <FaBell /> Updates
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
