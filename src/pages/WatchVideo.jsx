import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function WatchVideos() {
    const { videoId } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [video, setVideo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [isLiked, setIsLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(0);
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [subscribersCount, setSubscribersCount] = useState(0);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState("");
    const [postingComment, setPostingComment] = useState(false);

    useEffect(() => {
        const fetchVideo = async () => {
            try {
                const res = await api.get(`/videos/${videoId}`);
                setVideo(res.data?.data);
                const data = res.data?.data;
                setVideo(data);
                setIsLiked(Boolean(data?.isLiked));
                setLikesCount(data?.likesCount ?? 0);
                setIsSubscribed(Boolean(data?.owner?.isSubscribed));
                setSubscribersCount(data?.owner?.subscribersCount ?? 0);
            }
            catch (err) {
                setError(err.response?.data?.message || "Failed to load video");
            }
            finally {
                setLoading(false);
            }
        };
        fetchVideo();
    }, [videoId]);  // if the user clicks on another video from same page it automatically refetches

    useEffect(() => {
        const fetchComments = async () => {
            try {
                const res = await api.get(`/comments/${videoId}`);
                const payload = res.data?.data;
                setComments(Array.isArray(payload) ? payload : payload?.docs || []);
            } catch (err) {
                console.error("Failed to load comments:", err);
            }
        };

        fetchComments();
    }, [videoId]);

    const handleToggleLike = async () => {
        if (!user) return navigate("/login");
        try {
            await api.post(`/likes/toggle/v/${videoId}`);
            setIsLiked((prev) => {
                setLikesCount((count) => (prev ? Math.max(0, count - 1) : count + 1));
                return !prev;
            });
        } catch (err) {
            console.error("Failed to toggle like:", err);
        }
    };

    const handleToggleSubscribe = async () => {
        if (!user) return navigate("/login");
        const channelId = video?.owner?._id;
        if (!channelId) return;
        try {
            await api.post(`/subscriptions/c/${channelId}`);
            setIsSubscribed((prev) => {
                setSubscribersCount((count) => (prev ? Math.max(0, count - 1) : count + 1));
                return !prev;
            });
        } catch (err) {
            console.error("Failed to toggle subscription:", err);
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!user) return navigate("/login");
        if (!newComment.trim()) return;

        setPostingComment(true);
        try {
            const res = await api.post(`/comments/${videoId}`, {
                content: newComment.trim(),
            });
            const created = res.data?.data;
            if (created) {
                setComments((prev) => [
                    { ...created, owner: created.owner || user },
                    ...prev,
                ]);
            }
            setNewComment("");
        } catch (err) {
            console.error("Failed to post comment:", err);
        } finally {
            setPostingComment(false);
        }
    };

    const handleDeleteComment = async (commentId) => {
        try {
            await api.delete(`/comments/c/${commentId}`);
            setComments((prev) => prev.filter((c) => c._id !== commentId));
        } catch (err) {
            console.error("Failed to delete comment:", err);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-zinc-950 text-zinc-400 flex items-center justify-center">
                Loading video...
            </div>
        );
    }

    if (error || !video) {
        return (
            <div className="min-h-screen bg-zinc-950 text-red-400 flex flex-col items-center justify-center gap-3 px-4">
                <p>{error || "Video not found."}</p>
                <Link to="/" className="text-sm text-white underline">
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-white px-4 py-6 max-w-5xl mx-auto">
            {/* Video Player */}
            <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden border border-zinc-800">
                <video
                    src={video.videoFile}
                    poster={video.thumbnail}
                    controls
                    autoPlay
                    className="w-full h-full"
                />
            </div>

            {/* Title */}
            <h1 className="text-xl sm:text-2xl font-bold mt-4">{video.title}</h1>

            {/* Creator Info & Actions */}
            <div className="flex items-center justify-between flex-wrap gap-4 mt-3 pb-4 border-b border-zinc-800">
                <div className="flex items-center gap-3">
                    {video.owner?.avatar && (
                        <img
                            src={video.owner.avatar}
                            alt={video.owner.username}
                            className="w-10 h-10 rounded-full object-cover border border-zinc-700"
                        />
                    )}
                    <div>
                        <p className="font-semibold text-sm">
                            {video.owner?.fullName || video.owner?.username || "Creator"}
                        </p>
                        <p className="text-xs text-zinc-400">
                            {subscribersCount} subscribers
                        </p>
                    </div>

                    {user?._id !== video.owner?._id && (
                        <button
                            onClick={handleToggleSubscribe}
                            className={`ml-2 px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer ${
                                isSubscribed
                                    ? "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
                                    : "bg-white text-black hover:bg-zinc-200"
                            }`}
                        >
                            {isSubscribed ? "Subscribed" : "Subscribe"}
                        </button>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handleToggleLike}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer border ${
                            isLiked
                                ? "bg-red-600/20 border-red-500 text-red-400"
                                : "bg-zinc-900 border-zinc-700 text-zinc-200 hover:bg-zinc-800"
                        }`}
                    >
                        {isLiked ? "Liked" : "Like"} · {likesCount}
                    </button>

                    <span className="text-sm text-zinc-400">
                        {video.views ?? 0} views
                    </span>
                </div>
            </div>

            {/* Description */}
            <div className="mt-4 p-4 rounded-xl bg-zinc-900 border border-zinc-800">
                <p className="text-sm text-zinc-300 whitespace-pre-line">
                    {video.description}
                </p>
            </div>

            {/* Comments Section */}
            <div className="mt-8">
                <h2 className="text-lg font-semibold mb-4">
                    {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
                </h2>

                {/* Add Comment Form */}
                <form onSubmit={handleAddComment} className="flex gap-3 mb-6">
                    {user?.avatar && (
                        <img
                            src={user.avatar}
                            alt={user.username}
                            className="w-9 h-9 rounded-full object-cover shrink-0 border border-zinc-800"
                        />
                    )}
                    <div className="flex-1 flex gap-2">
                        <input
                            type="text"
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder={user ? "Add a comment..." : "Sign in to comment..."}
                            className="flex-1 px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 focus:outline-none focus:border-red-500 text-sm"
                        />
                        <button
                            type="submit"
                            disabled={postingComment || !newComment.trim()}
                            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-sm font-medium transition disabled:opacity-50 cursor-pointer"
                        >
                            {postingComment ? "Posting..." : "Post"}
                        </button>
                    </div>
                </form>

                {/* Comments List */}
                <div className="space-y-4">
                    {comments.length === 0 ? (
                        <p className="text-sm text-zinc-500">No comments yet. Be the first to comment!</p>
                    ) : (
                        comments.map((comment) => (
                            <div
                                key={comment._id}
                                className="flex gap-3 p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/70"
                            >
                                {comment.owner?.avatar && (
                                    <img
                                        src={comment.owner.avatar}
                                        alt={comment.owner.username}
                                        className="w-8 h-8 rounded-full object-cover shrink-0 border border-zinc-700"
                                    />
                                )}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="text-xs font-semibold text-zinc-200">
                                            @{comment.owner?.username || "user"}
                                        </p>
                                        {user?._id === comment.owner?._id && (
                                            <button
                                                onClick={() => handleDeleteComment(comment._id)}
                                                className="text-xs text-zinc-500 hover:text-red-400 cursor-pointer transition"
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </div>
                                    <p className="text-sm text-zinc-300 mt-1 wrap-break-words">
                                        {comment.content}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
