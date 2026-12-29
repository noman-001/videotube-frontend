import {useState, useEffect} from "react";
import {Link, useSearchParams} from "react-router-dom";
import api from "../api/axios";

export default function Home(){
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchParams] = useSearchParams();
    const query = searchParams.get("query") || "";

    useEffect(()=>{
        const fetchVideos = async()=>{
            try{
                const url = query
                    ? `/videos?query=${encodeURIComponent(query)}`
                    : "/videos";
                const res = await api.get(url);
                const payload = res.data?.data;
                setVideos(Array.isArray(payload) ? payload : payload?.docs || []);
            }
            catch(err){
                setError(err.response?.data?.message || "Failed to load videos.");
            }
            finally{
                setLoading(false);
            }
        };
        fetchVideos();
    },[query]);

    // format video duration
    const formatDuration = (seconds)=>{
        if(!seconds && seconds!==0) return "";
        const mins = Math.floor(seconds/60);
        const secs = Math.floor(seconds%60);
        return `${mins}:${secs.toString().padStart(2,"0")}`;
    }

    // render loading
    if(loading){
        return(
            <div className="min-h-screen bg-zinc-950 text-zinc-400 flex items-center justify-center">
                Loading videos...
            </div>
        );
    }
    if (error) {
        return (
            <div className="min-h-screen bg-zinc-950 text-red-400 flex items-center justify-center px-4">
                {error}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-white p-6">
            {videos.length === 0 ? (
                <div className="text-center text-zinc-400 mt-20">
                    <p className="text-lg font-medium text-white mb-2">No videos yet</p>
                    <p className="text-sm mb-4">Upload your first video to see it here.</p>
                    <Link
                        to="/upload"
                        className="inline-block px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition"
                    >
                        + Upload Video
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {videos.map((video) => (
                        <Link
                            key={video._id}
                            to={`/watch/${video._id}`}
                            className="group flex flex-col gap-2"
                        >
                            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-zinc-900">
                                <img
                                    src={video.thumbnail}
                                    alt={video.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                                />
                                {video.duration != null && (
                                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-xs font-medium">
                                        {formatDuration(video.duration)}
                                    </span>
                                )}
                            </div>

                            <div className="flex gap-3 mt-1">
                                {video.owner?.avatar && (
                                    <img
                                        src={video.owner.avatar}
                                        alt={video.owner.username}
                                        className="w-9 h-9 rounded-full object-cover shrink-0 border border-zinc-800"
                                    />
                                )}
                                <div className="min-w-0">
                                    <h2 className="text-sm font-semibold text-white line-clamp-2 leading-snug">
                                        {video.title}
                                    </h2>
                                    <p className="text-xs text-zinc-400 mt-1">
                                        {video.owner?.fullName || video.owner?.username || "Creator"}
                                    </p>
                                    <p className="text-xs text-zinc-500">
                                        {video.views ?? 0} views
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}