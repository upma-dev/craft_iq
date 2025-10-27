import React from "react";

const ShimmerLoader = ({ className = "" }) => {
  return <div className={`shimmer rounded ${className}`}></div>;
};

export default ShimmerLoader;
