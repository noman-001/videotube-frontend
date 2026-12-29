import { useState } from "react";
import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

export default function Navbar(){
    const {user, logout} = useAuth();
    const navigate = useNavigate();
    const [query, setQuery] = useState("");

    const handleLogout = async()=>{
        await logout();
        navigate("/login");
    };
    const handleSearch = (e) => {
        e.preventDefault();
        const trimmed = query.trim();
        if (trimmed) {
            navigate(`/?query=${encodeURIComponent(trimmed)}`);
        } else {
            navigate("/");
        }
    };

    return(
        <nav className="sticky top-0 z-50 h-16 px-6 bg-zinc-950/90 backdrop-blur border-b border-zinc-800 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white">
                <span className="px-2 py-0.5 rounded bg-red-600 text-sm">▶</span>
                VideoTube
            </Link>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-md flex">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search videos..."
                    className="w-full px-4 py-1.5 rounded-l-full bg-zinc-900 border border-zinc-700 text-sm text-white focus:outline-none focus:border-red-500"
                />
                <button
                    type="submit"
                    className="px-4 py-1.5 rounded-r-full bg-zinc-800 hover:bg-zinc-700 border border-l-0 border-zinc-700 text-sm text-zinc-200 cursor-pointer transition"
                >
                    Search
                </button>
            </form>

            {/* Right side */}
            <div className="flex items-center gap-4">
                {user ? (
                    <>
                        <Link
                            to="/upload"
                            className="px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-sm font-medium text-white transition"
                        >
                            + Upload
                        </Link>
                        <Link to={`/channel/${user.username}`}>
                            <img
                                src={user.avatar}
                                alt={user.username}
                                    className="w-9 h-9 rounded-full object-cover border border-zinc-700"
                            />
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-sm font-medium text-white cursor-pointer transition"
                        >
                            Log Out
                        </button>
                    </>
                ) : (
                    <>
                        <Link
                            to="/login"
                            className="px-4 py-1.5 rounded-lg text-sm font-medium text-zinc-300 hover:text-white transition"
                        >
                            Sign In
                        </Link>
                        <Link
                            to="/register"
                            className="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-sm font-medium text-white transition"
                        >
                            Create Account
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}