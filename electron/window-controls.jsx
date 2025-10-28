import React from "react";

// Custom window controls component for Electron
const WindowControls = () => {
  // Only render in Electron environment
  if (!window.electronAPI) return null;

  const handleMinimize = () => {
    window.electronAPI.minimizeWindow();
  };

  const handleMaximize = () => {
    window.electronAPI.maximizeWindow();
  };

  const handleClose = () => {
    window.electronAPI.closeWindow();
  };

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={handleMinimize}
        className="w-3 h-3 rounded-full bg-yellow-400 hover:bg-yellow-500 transition-colors"
        title="Minimize"
      />
      <button
        onClick={handleMaximize}
        className="w-3 h-3 rounded-full bg-green-400 hover:bg-green-500 transition-colors"
        title="Maximize"
      />
      <button
        onClick={handleClose}
        className="w-3 h-3 rounded-full bg-red-400 hover:bg-red-500 transition-colors"
        title="Close"
      />
    </div>
  );
};

export default WindowControls;
