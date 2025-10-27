import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { SignIn, useUser } from "@clerk/clerk-react";
import { useTheme } from "../context/ThemeContext";

const Layout = () => {
  const navigate = useNavigate();
  const [sidebar, setSidebar] = useState(false);
  const { user } = useUser();
  const { isDarkMode, toggleTheme } = useTheme();

  // Set default sidebar state based on screen size
  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 1024;
      if (desktop) {
        setSidebar(true); // Open by default on desktop
      } else {
        setSidebar(false); // Closed by default on tablet/mobile
      }
    };

    handleResize(); // Set initial state
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return user ? (
    <div
      className="flex flex-col items-start justify-start h-screen"
      style={{ background: "var(--bg-primary)" }}
    >
      <nav className="w-full px-8 min-h-14 flex items-center justify-between glass border-b border-white/10">
        <img
          src={assets.logo}
          alt=""
          className="cursor-pointer w-32 sm:w-44 hover:scale-105 transition-transform duration-300"
          onClick={() => navigate("/")}
        />
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full glass glow-hover"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
          <div>
            {sidebar ? (
              <X
                onClick={() => setSidebar(false)}
                className="w-6 h-6 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                aria-label="Close sidebar"
              />
            ) : (
              <Menu
                onClick={() => setSidebar(true)}
                className="w-6 h-6 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                aria-label="Open sidebar"
              />
            )}
          </div>
        </div>
      </nav>
      <div className="flex-1 w-full flex h-[calc(100vh-64px)]">
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
        <div
          className="flex-1 max-w-4xl mx-auto relative"
          style={{ background: "var(--bg-secondary)" }}
        >
          <Outlet />
        </div>
      </div>
    </div>
  ) : (
    <div
      className="flex items-center justify-center h-screen"
      style={{ background: "var(--bg-primary)" }}
    >
      <SignIn />
    </div>
  );
};

export default Layout;
