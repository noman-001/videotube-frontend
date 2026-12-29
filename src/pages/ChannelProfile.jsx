import {useState, useEffect} from "react";
import {useParams, Link, useNavigate} from "react-router-dom";
import api from "../api/axios";
import {useAuth} from "../context/AuthContext";

export default function ChannelProfile(){
    const {username} = useParams();
    const {user} = useAuth();
    const navigate = useNavigate();

    const [channel, setChannel] = useState(null);
    const [videos, setVideos] = useState([]);
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [subscribersCount, setSubscribersCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(()=>{
        const fetchChannelData = async()=>{
            setLoading(true);
            setError("");
            try{
                const profileRes = await api.get(`/users/c/${username}`);
                const profileData = profileRes.data?.data;
                setChannel(profileData);
                setIsSubscribed(Boolean(profileData?.isSubscribed));
                setSubscribersCount(profileData?.subscribersCount??0);
                if(profileData?._id){
                    const videosRes = await api.get(`/videos?userId=${profileData._id}`);
                    const payload = videosRes.data?.data;
                    setVideos(Array.isArray(payload)?payload:payload?.docs || []);
                }
            }
            catch(err){
                setError(err.response?.data?.message || "Failed to load channel");
            }
            finally{
                setLoading(false);
            }
        };
        fetchChannelData();
    }, [username]);

    const handleToggleSubscribe = async()=>{
        if(!user) return navigate("/login");
        if(!channel?._id) return;
        try{
            await api.post(`/subscriptions/c/${channel._id}`);
            setIsSubscribed((prev)=>{
                setSubscribersCount((count)=>(prev? Math.max(0,count-1):count+1));
                return !prev;
            });
        }
        catch(err){
            console.error("Failed to toggle subscription: ",err);
        }
    };
    const formatDuration = (seconds) =>{
        if(!seconds && seconds !==0) return "";
        const mins = Math.floor(seconds/60);
        const secs = Math.floor(seconds%60);
        return `${mins}:${secs.toString().padStart(2,"0")}`;
    };
    if (loading) {
        return (
            <div className="min-h-screen bg-zinc-950 text-zinc-400 flex items-center justify-center">
                Loading channel...
            </div>
        );
    }

    if (error || !channel) {
        return (
            <div className="min-h-screen bg-zinc-950 text-red-400 flex flex-col items-center justify-center gap-3 px-4">
                <p>{error || "Channel not found."}</p>
                <Link to="/" className="text-sm text-white underline">
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-white pb-12">
            {/* Cover Image */}
            <div className="w-full h-40 sm:h-56 bg-zinc-900 overflow-hidden">
                {channel.coverImage ? (
                    <img
                        src={channel.coverImage}
                        alt={`${channel.username} cover`}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full bg-linear-to-r from-zinc-900 via-zinc-800 to-zinc-900" />
                )}
            </div>

            {/* Channel Header */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 sm:-mt-12 pb-6 border-b border-zinc-800">
                    <div className="flex items-end gap-4">
                        <img
                            src={channel.avatar}
                            alt={channel.username}
                            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-zinc-950 bg-zinc-900 shrink-0"
                        />
                        <div className="pb-1">
                            <h1 className="text-2xl font-bold">{channel.fullName}</h1>
                            <p className="text-sm text-zinc-400">
                                @{channel.username} · {subscribersCount} subscribers ·{" "}
                                {videos.length} {videos.length === 1 ? "video" : "videos"}
                            </p>
                        </div>
                    </div>

                    {user?._id !== channel._id ? (
                        <button
                            onClick={handleToggleSubscribe}
                            className={`px-5 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                                isSubscribed
                                    ? "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
                                    : "bg-white text-black hover:bg-zinc-200"
                            }`}
                        >
                            {isSubscribed ? "Subscribed" : "Subscribe"}
                        </button>
                    ) : (
                        <Link
                            to="/upload"
                            className="px-5 py-2 rounded-full bg-red-600 hover:bg-red-700 text-sm font-semibold transition text-center"
                        >
                            + Upload Video
                        </Link>
                    )}
                </div>

                {/* Videos Grid */}
                <div className="mt-8">
                    <h2 className="text-lg font-semibold mb-4">Videos</h2>

                    {videos.length === 0 ? (
                        <p className="text-sm text-zinc-500">This channel hasn't uploaded any videos yet.</p>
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
                                    <div>
                                        <h3 className="text-sm font-semibold text-white line-clamp-2 leading-snug">
                                            {video.title}
                                        </h3>
                                        <p className="text-xs text-zinc-500 mt-1">
                                            {video.views ?? 0} views
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}