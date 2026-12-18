import {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

export default function Register(){
    const [fullName, setFullName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [avatar, setAvatar] = useState(null);
    const [coverImage, setCoverImage] = useState(null);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const {register} = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async(e)=>{
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try{
            const formData = new FormData();
            formData.append("fullName", fullName);
            formData.append("username", username);
            formData.append("email", email);
            formData.append("password", password);
            if(avatar) formData.append("avatar", avatar);
            if(coverImage) formData.append("coverImage", coverImage);

            await register(formData);
            navigate("/login");
        }
        catch(err){
            console.error("REGISTER ERROR:", err);
            setError(err.response?.data?.message || "Registration failed. Please try again.")
        }
        finally{
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-xl">
                <h1 className="text-2xl font-bold text-center mb-2">Create Account</h1>
                <p className="text-zinc-400 text-sm text-center mb-6">
                    Join VideoTube to watch and upload videos
                </p>

                {error && (
                    <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Full Name</label>
                        <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Mohd Noman"
                            className="w-full px-4 py-2.5 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Username</label>
                        <input
                            type="text"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="noman"
                            className="w-full px-4 py-2.5 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="noman@example.com"
                            className="w-full px-4 py-2.5 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Avatar (required)</label>
                        <input
                            type="file"
                            accept="image/*"
                            required
                            onChange={(e) => setAvatar(e.target.files[0])}
                            className="w-full text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-zinc-800 file:text-white hover:file:bg-zinc-700 cursor-pointer"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Cover Image (optional)</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setCoverImage(e.target.files[0])}
                            className="w-full text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-zinc-800 file:text-white hover:file:bg-zinc-700 cursor-pointer"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 font-semibold transition disabled:opacity-50 cursor-pointer"
                    >
                        {submitting ? "Creating account..." : "Create Account"}
                    </button>
                </form>

                <p className="text-sm text-zinc-400 text-center mt-6">
                    Already have an account?{" "}
                    <Link to="/login" className="text-red-500 hover:underline">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}