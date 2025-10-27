import { Protect, useClerk, useUser } from "@clerk/clerk-react";
import {
  Eraser,
  FileText,
  Hash,
  House,
  Image,
  LogOut,
  Scissors,
  SquarePen,
  Users,
  Sparkles,
} from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Tooltip } from "react-tooltip";

// Navigation items array defining menu structure with icons and routes
const navItems = [
  {
    to: "/ai",
    label: "Dashboard",
    Icon: House,
    color: "from-purple-500 to-pink-500",
  },
  {
    to: "/ai/write-article",
    label: "Write Article",
    Icon: SquarePen,
    color: "from-blue-500 to-cyan-500",
  },
  {
    to: "/ai/blog-titles",
    label: "Blog Titles",
    Icon: Hash,
    color: "from-indigo-500 to-purple-500",
  },
  {
    to: "/ai/generate-images",
    label: "Generate Images",
    Icon: Image,
    color: "from-green-500 to-teal-500",
  },
  {
    to: "/ai/remove-background",
    label: "Remove Background",
    Icon: Eraser,
    color: "from-yellow-500 to-orange-500",
  },
  {
    to: "/ai/remove-object",
    label: "Remove Object",
    Icon: Scissors,
    color: "from-pink-500 to-rose-500",
  },
  {
    to: "/ai/review-resume",
    label: "Review Resume",
    Icon: FileText,
    color: "from-orange-500 to-red-500",
  },
  {
    to: "/ai/community",
    label: "Community",
    Icon: Users,
    color: "from-cyan-500 to-blue-500",
  },
];

// Main Sidebar component with responsive design and animations
const Sidebar = ({ sidebar, setSidebar }) => {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();

  // Main sidebar container with responsive positioning and smooth animations
  return (
    <motion.div
      initial={{ x: -250 }}
      animate={{ x: sidebar ? 0 : -250 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed left-0 top-14 bottom-0 w-60 glass flex flex-col justify-between items-center z-40"
    >
      {/* User profile section with avatar and name */}
      <div className="my-7 w-full">
        <motion.img
          whileHover={{ scale: 1.1 }}
          src={user.imageUrl}
          alt="user Avatar"
          className="w-13 rounded-full mx-auto glow-hover"
        />
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-1 text-center font-semibold"
        >
          {user.fullName}
        </motion.h1>
        {/* Navigation menu items with staggered animations */}
        <div className="mt-6">
          {navItems.map(({ to, label, Icon, color }, index) => (
            <motion.div
              key={to}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, x: 8 }}
            >
              <NavLink
                to={to}
                end={to === "/ai"}
                onClick={() => {
                  setSidebar(false);
                }}
                className={({ isActive }) =>
                  `px-3.5 py-3 mx-2 my-1 flex items-center gap-3 rounded-xl transition-all duration-300 relative overflow-hidden group ${
                    isActive
                      ? `bg-gradient-to-r ${color} text-white shadow-lg shadow-purple-500/25`
                      : "nav-item-gradient hover:shadow-lg hover:shadow-purple-500/10"
                  }`
                }
                data-tooltip-id={`tooltip-${to}`}
                data-tooltip-content={label}
              >
                {({ isActive }) => (
                  <>
                    <div className="relative z-10 flex items-center gap-3">
                      <motion.div
                        whileHover={{ rotate: 15 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 10,
                        }}
                      >
                        <Icon
                          className={`w-5 h-5 transition-all duration-300 ${
                            isActive ? "text-white" : "text-purple-400"
                          }`}
                        />
                      </motion.div>
                      <span
                        className={`font-medium ${
                          isActive ? "text-white" : "text-gray-700"
                        }`}
                      >
                        {label}
                      </span>
                    </div>

                    {/* Animated background gradient on hover */}
                    {!isActive && (
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-10 rounded-xl`}
                        initial={false}
                        whileHover={{ opacity: 0.1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}

                    {/* Active indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r-full"
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Footer section with user profile and logout */}
      <div className="w-full border-t border-white/20 p-4 px-7 flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex gap-2 items-center cursor-pointer glass p-2 rounded-lg"
          onClick={openUserProfile}
          aria-label="Open user profile"
        >
          <img src={user.imageUrl} className="w-8 rounded-full" alt="" />
          <div>
            <h1 className="text-sm font-medium">{user.fullName}</h1>
            <p className="text-xs opacity-75">
              <Protect plan="premium" fallback="Free">
                Premium
              </Protect>{" "}
              Plan
            </p>
          </div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <LogOut
            onClick={signOut}
            className="w-5 h-5 opacity-60 hover:opacity-100 transition-opacity cursor-pointer glow-hover p-2 rounded-full"
            aria-label="Sign out"
          />
        </motion.div>
      </div>
      {/* Tooltip component */}
      <Tooltip place="right" />
    </motion.div>
  );
};

export default Sidebar;
