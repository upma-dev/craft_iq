import { Edit, Sparkles, Copy } from "lucide-react";
import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import Markdown from "react-markdown";
import ShimmerLoader from "../components/ShimmerLoader";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const WriteArticle = () => {
  const articleLength = [
    { length: 800, text: "Short (500-800 words)" },
    { length: 1200, text: "Medium (800-1200 words)" },
    { length: 1600, text: "Long (1200+ words)" },
  ];

  const [selectedLength, setSelectedLength] = useState(articleLength[0]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");

  const { getToken } = useAuth();

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(content);
      toast.success("Article copied to clipboard!");
    } catch {
      toast.error("Failed to copy article");
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const prompt = `Write an article about ${input} in ${selectedLength.text}`;

      const { data } = await axios.post(
        "/api/ai/generate-article",
        { prompt, length: selectedLength.length },
        {
          headers: { Authorization: `Bearer ${await getToken()}` },
        }
      );

      if (data.success) {
        setContent(data.content);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }

    setLoading(false);
  };

  return (
    <motion.div
      className="h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 max-w-6xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* left col */}
      <motion.form
        onSubmit={onSubmitHandler}
        className="w-full max-w-lg p-6 glass rounded-xl"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="w-6 h-6" style={{ color: "#4A7AFF" }} />
          </motion.div>
          <h1
            className="text-xl font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Article Configuration
          </h1>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p
            className="text-sm font-medium mb-2"
            style={{ color: "var(--text-secondary)" }}
          >
            Article Topic
          </p>
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            className="w-full p-3 px-4 outline-none text-sm rounded-lg border transition-all duration-300 focus:glow"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
            placeholder="The future of Artificial Intelligence is ...."
            required
          />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p
            className="mt-4 text-sm font-medium mb-3"
            style={{ color: "var(--text-secondary)" }}
          >
            Article Length
          </p>
          <div className="flex gap-3 flex-wrap">
            {articleLength.map((item, index) => (
              <motion.span
                key={index}
                onClick={() => setSelectedLength(item)}
                className={`text-xs px-4 py-2 border rounded-full cursor-pointer transition-all duration-300 ${
                  selectedLength.text === item.text
                    ? "gradient-bg text-white glow"
                    : "glass hover:glow-hover"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  color:
                    selectedLength.text === item.text
                      ? "white"
                      : "var(--text-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                {item.text}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.button
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 modern-gradient text-white px-6 py-3 mt-8 text-sm rounded-lg cursor-pointer glow-hover disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {loading ? (
            <motion.span
              className="w-5 h-5 rounded-full border-2 border-t-transparent"
              style={{ borderColor: "white", borderTopColor: "transparent" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          ) : (
            <Edit className="w-5" />
          )}
          Generate Article
        </motion.button>
      </motion.form>

      {/* right col */}
      <motion.div
        className="w-full max-w-lg p-6 glass rounded-xl flex flex-col min-h-96 max-h-[600px]"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Edit className="w-5 h-5" style={{ color: "#4A7AFF" }} />
            <h1
              className="text-xl font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              Generated Article
            </h1>
          </div>
          {content && (
            <button
              onClick={copyToClipboard}
              className="p-2 rounded-lg glass hover:glow-hover transition-all duration-300"
              title="Copy to clipboard"
            >
              <Copy
                className="w-4 h-4"
                style={{ color: "var(--text-secondary)" }}
              />
            </button>
          )}
        </div>

        {!content ? (
          loading ? (
            <div className="flex-1 flex justify-center items-center">
              <div className="grid grid-cols-2 gap-4 w-full">
                {[...Array(4)].map((_, i) => (
                  <ShimmerLoader key={i} className="h-20 rounded-lg" />
                ))}
              </div>
            </div>
          ) : (
            <motion.div
              className="flex-1 flex justify-center items-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div
                className="text-sm flex flex-col items-center gap-5"
                style={{ color: "var(--text-secondary)" }}
              >
                <Edit className="w-12 h-12" />
                <p>Enter a topic and click "Generate Article" to get started</p>
              </div>
            </motion.div>
          )
        ) : (
          <motion.div
            className="mt-3 h-full overflow-y-scroll text-sm"
            style={{ color: "var(--text-secondary)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="reset-tw">
              <Markdown>{content}</Markdown>
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default WriteArticle;
