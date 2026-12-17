import {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

export default function Login(){
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const {login} = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async(e)=>{
        e.preventDefault();  // stops the browser's default HTML form behavior (which would reload the entire page).
        setError("");
        setSubmitting(true);

        try{
            const payload = identifier.includes("@")
            ? {email:identifier,password}
            : {username:identifier,password};

            await login(payload);
            navigate("/");
        }
        catch(err){
            setError(err.response?.data?.message || "Login failed! Check your credentials.");
        }
        finally{  // always re-enables the button whether login passed or failed.
            setSubmitting(false);
        }
    };

    return(
        <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-xl">
                <h1 className="text-2xl font-bold text-center mb-2">Sign in to VideoTube</h1>
                <p className="text-zinc-400 text-sm text-center mb-6">
                    Enter your username or email to continue
                </p>

                {error && (
                    <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Username or Email</label>
                        <input
                            type="text"
                            required
                            value={identifier}
                            onChange={(e) => setIdentifier(e.target.value)}
                            placeholder="noman or noman@example.com"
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

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 font-semibold transition disabled:opacity-50 cursor-pointer"
                    >
                        {submitting ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <p className="text-sm text-zinc-400 text-center mt-6">
                    Don&apos;t have an account?{" "}
                    <Link to="/register" className="text-red-500 hover:underline">
                        Create one
                    </Link>
                </p>

            </div>
        </div>
    )

}