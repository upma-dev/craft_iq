import React, { useState } from "react";
import Markdown from "react-markdown";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/clerk-react";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const CreationItem = ({ item, onDelete }) => {
  const [expanded, setExpanded] = useState(false);
  const { getToken } = useAuth();

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this creation?")) {
      try {
        const { data } = await axios.delete(`/api/user/creations/${item.id}`, {
          headers: { Authorization: `Bearer ${await getToken()}` },
        });
        if (data.success) {
          toast.success(data.message);
          if (onDelete) onDelete(item.id);
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        toast.error(error.message);
      }
    }
  };

  return (
    <motion.div
      onClick={() => setExpanded(!expanded)}
      className="p-4 max-w-5xl text-sm glass rounded-xl cursor-pointer glow-hover"
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex justify-between items-center gap-4">
        <div>
          <h2
            className="font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {item.prompt}
          </h2>
          <p style={{ color: "var(--text-secondary)" }}>
            {item.type} - {new Date(item.created_at).toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            onClick={handleDelete}
            className="bg-red-500/20 text-red-500 hover:bg-red-600 hover:text-white px-3 py-1 rounded-full font-medium transition-colors flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Delete creation"
          >
            <Trash2 className="w-4 h-4" />
          </motion.button>
          <motion.button
            className="gradient-bg text-white px-4 py-1 rounded-full font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {item.type}
          </motion.button>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown
              className="w-5 h-5"
              style={{ color: "var(--text-secondary)" }}
            />
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div
              className="mt-4 pt-4 border-t"
              style={{ borderColor: "var(--border-color)" }}
            >
              {item.type === "image" ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <img
                    src={item.content}
                    className="w-full max-w-md rounded-lg shadow-lg"
                    alt=""
                  />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Markdown className="reset-tw">{item.content}</Markdown>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CreationItem;
