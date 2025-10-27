import { useAuth, useUser } from "@clerk/clerk-react";
import React, { useEffect, useState } from "react";
import { Heart, MessageCircle, Share2, Download, X } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Community = () => {
  const [creations, setCreations] = useState([]);
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [selectedCreation, setSelectedCreation] = useState(null);
  const [downloadedCreations, setDownloadedCreations] = useState(new Set());

  const { getToken } = useAuth();

  const fetchCreations = async () => {
    try {
      const { data } = await axios.get("/api/user/get-published-creations", {
        headers: {
          Authorization: `Bearer ${await getToken()}`,
        },
      });
      if (data.success) {
        setCreations(data.creations);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
    setLoading(false);
  };

  const imageLikeToggle = async (id) => {
    try {
      const { data } = await axios.post(
        "/api/user/toggle-like-creation",
        { id },
        {
          headers: {
            Authorization: `Bearer ${await getToken()}`,
          },
        }
      );
      if (data.success) {
        toast.success(data.message);
        await fetchCreations();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const shareCreation = async (creation) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check out this creation",
          text: creation.prompt,
          url: creation.content,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(creation.content);
      toast.success("Link copied to clipboard");
    }
  };

  const downloadImage = async (url, filename, creationId) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
      setDownloadedCreations((prev) => new Set(prev).add(creationId));
    } catch (error) {
      console.error("Download failed:", error);
      toast.error("Failed to download image");
    }
  };

  const closeOverlay = (creationId) => {
    setDownloadedCreations((prev) => {
      const newSet = new Set(prev);
      newSet.delete(creationId);
      return newSet;
    });
  };

  const openComments = async (creationId) => {
    setSelectedCreation(creationId);
    setCommentsLoading(true);
    try {
      const { data } = await axios.get(`/api/user/comments/${creationId}`, {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      if (data.success) {
        setComments(data.comments);
      }
    } catch {
      toast.error("Failed to load comments");
    }
    setCommentsLoading(false);
  };

  const closeComments = () => {
    setSelectedCreation(null);
    setComments([]);
    setCommentText("");
  };

  const submitComment = async () => {
    if (!commentText.trim()) return;
    try {
      const { data } = await axios.post(
        "/api/user/add-comment",
        {
          creationId: selectedCreation,
          content: commentText,
        },
        {
          headers: { Authorization: `Bearer ${await getToken()}` },
        }
      );
      if (data.success) {
        setComments([data.comment, ...comments]);
        setCommentText("");
        toast.success("Comment added");
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Failed to add comment");
    }
  };

  useEffect(() => {
    if (user) fetchCreations();
  }, [user]);

  return !loading ? (
    <div className="flex-1 h-full flex flex-col gap-4 p-6">
      Creations
      <div className="bg-white h-full w-full rounded-xl overflow-y-scroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {creations.map((creation, index) => (
          <div key={index} className="relative group">
            <img
              src={creation.content}
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm p-3 text-white rounded-b-lg">
              <div className="flex justify-between items-center">
                <div className="flex gap-2 items-center">
                  <div className="flex items-center gap-1">
                    <Heart
                      onClick={() => imageLikeToggle(creation.id)}
                      className={`${
                        creation.likes?.includes(user?.id)
                          ? "fill-red-500 text-red-600"
                          : "text-white"
                      } w-5 h-5 hover:scale-110 cursor-pointer`}
                    />
                    <span className="text-xs text-white">
                      {creation.likes?.length || 0}
                    </span>
                  </div>
                  <MessageCircle
                    onClick={() => openComments(creation.id)}
                    className="w-5 h-5 hover:scale-110 cursor-pointer text-white"
                  />
                  <Share2
                    onClick={() => shareCreation(creation)}
                    className="w-5 h-5 hover:scale-110 cursor-pointer text-white"
                  />
                  <Download
                    onClick={() =>
                      downloadImage(
                        creation.content,
                        `creation-${creation.id}.png`,
                        creation.id
                      )
                    }
                    className="w-5 h-5 hover:scale-110 cursor-pointer text-white"
                  />
                </div>
                {downloadedCreations.has(creation.id) && (
                  <X
                    onClick={() => closeOverlay(creation.id)}
                    className="w-6 h-6 hover:scale-110 cursor-pointer text-red-500"
                  />
                )}
              </div>
              <p className="text-sm mt-2 opacity-80">{creation.prompt}</p>
            </div>
          </div>
        ))}
      </div>
      {selectedCreation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Comments</h3>
              <button
                onClick={closeComments}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>
            <div className="space-y-4 mb-4">
              {commentsLoading ? (
                <div className="text-center">Loading comments...</div>
              ) : (
                comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <img
                      src={comment.user_image || "/default-avatar.png"}
                      alt=""
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="font-semibold text-sm">
                        {comment.user_name}
                      </p>
                      <p className="text-sm">{comment.content}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(comment.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 border rounded px-3 py-2"
                onKeyPress={(e) => e.key === "Enter" && submitComment()}
              />
              <button
                onClick={submitComment}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  ) : (
    <div className="flex justify-center items-center h-full">
      <span className="w-10 h-10 my-1 rounded-full border-3 border-primary border-t-transparent animate-spin"></span>
    </div>
  );
};

export default Community;
