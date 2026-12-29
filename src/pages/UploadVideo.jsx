import {useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../api/axios";
import {useAuth} from "../context/AuthContext";

export default function UploadVideo(){
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [videoFile, setVideoFile] = useState(null);
    const [thumbnail, setThumbnail] = useState(null);
    const [error, setError] = useState("");
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    const {user} = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async(e)=>{
        e.preventDefault();
        setError("");
        if(!videoFile || !thumbnail){
            setError("Both a video file and a thumbnail image are required");
            return;
        }
        setUploading(true);
        setProgress(0);

        try{
            const formData = new FormData();
            formData.append("title", title);
            formData.append("description", description);
            formData.append("videoFile", videoFile);
            formData.append("thumbnail", thumbnail);

            await api.post("/videos", formData, {
                onUploadProgress: (progressEvent) => {
                    if (!progressEvent.total) return;
                    const percent = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    setProgress(percent);
                },
            });
            navigate("/");
        }
        catch(err){
            setError(err.respond?.data?.message || "Video upload failed. Please try again.");
        }
        finally{
            setUploading(false);
            setProgress(0);
        }
    };

    if(!user){
        return(
            <div className = "min-h-screen bg-zinc-950 text-white flex flex-col item-center justify-center gap-3 px-4">
                <p className="text-zinc-300">Please sign in to upload a video</p>
                <button
                    onClick={()=>navigate("/login")}
                    className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 font-medium cursor-pointer"
                >
                    Go to Sign In
                </button>
            </div>
        );
    }

    return(
        <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-xl">
                <h1 className="text-2xl font-bold mb-1">Upload Video</h1>
                <p className="text-zinc-400 text-sm mb-6">
                    Share a new video with VideoTube
                </p>
                {error &&(
                    <div>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Title</label>
                        <input
                            type="text"
                            required
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Give your video a title"
                            className="w-full px-4 py-2.5 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Description</label>
                        <textarea
                            rows={4}
                            required
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Tell viewers about your video"
                            className="w-full px-4 py-2.5 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500 resize-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Video File (MP4, WebM, etc.)</label>
                        <input
                            type="file"
                            accept="video/*"
                            required
                            onChange={(e) => setVideoFile(e.target.files[0])}
                            className="w-full text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-zinc-800 file:text-white hover:file:bg-zinc-700 cursor-pointer"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Thumbnail Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            required
                            onChange={(e) => setThumbnail(e.target.files[0])}
                            className="w-full text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-zinc-800 file:text-white hover:file:bg-zinc-700 cursor-pointer"
                        />
                    </div>

                    {uploading && (
                        <div className="space-y-1.5">
                            <div className="flex justify-between text-xs text-zinc-400">
                                <span>
                                    {progress < 100
                                        ? "Uploading to server..."
                                        : "Processing on Cloudinary..."}
                                </span>
                                <span>{progress}%</span>
                            </div>
                            <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-red-600 transition-all duration-150"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={uploading}
                        className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 font-semibold transition disabled:opacity-50 cursor-pointer"
                    >
                        {uploading ? "Uploading to Cloudinary..." : "Publish Video"}
                    </button>
                </form>
            </div>
        </div>
    );
}