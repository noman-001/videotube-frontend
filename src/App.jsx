import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import {AuthProvider, useAuth} from "./context/AuthContext";
import Login from "./pages/login";
import Register from "./pages/register";

function Home(){
  const {user, logout} = useAuth();
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center gap-4 px-4">
            <h1 className="text-3xl font-bold">VideoTube</h1>

            {user ? (
                <div className="flex flex-col items-center gap-3 bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
                    <img
                        src={user.avatar}
                        alt={user.username}
                        className="w-20 h-20 rounded-full object-cover border-2 border-red-500"
                    />
                    <p className="text-lg font-semibold">{user.fullName}</p>
                    <p className="text-zinc-400 text-sm">@{user.username}</p>
                    <button
                        onClick={logout}
                        className="mt-2 px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 font-medium cursor-pointer"
                    >
                        Log Out
                    </button>
                </div>
            ) : (
                <div className="flex gap-3">
                    <Link
                        to="/login"
                        className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 font-medium"
                    >
                        Sign In
                    </Link>
                    <Link
                        to="/register"
                        className="px-5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 font-medium"
                    >
                        Create Account
                    </Link>
                </div>
            )}
        </div>
  );
}

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login />}/>
          <Route path="/register" element={<Register />}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}