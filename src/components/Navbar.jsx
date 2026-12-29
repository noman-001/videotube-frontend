import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

export default function Navbar(){
    const {user, logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = async()=>{
        await logout();
        navigate("/login");
    };

    return(
        <nav className="sticky top-0 z-50 h-16 px-6 bg-zinc-950/90 backdrop-blur border-b border-zinc-800 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white">
                <span className="px-2 py-0.5 rounded bg-red-600 text-sm">▶</span>
                VideoTube
            </Link>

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