// import {v2 as cloudinary} from "cloudinary"

// const connectCloudinary = async()=>{
//     cloudinary.config({
//         cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//         api_key:process.env.CLOUDINARY_API_KEY,
//         api_secret:process.env.CLOUDINARY_API_SECRET
//     })
// }

// export default connectCloudinary

// cloudinary.js
// configs/cloudinary.js
// configs/cloudinary.js
import { v2 as cloudinary } from "cloudinary";

export const connectCloudinary = async () => {
  try {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    console.log("✅ Cloudinary connected successfully");
  } catch (error) {
    console.error("❌ Cloudinary connection failed:", error);
  }
};

export { cloudinary }; // ✅ now cloudinary can be imported elsewhere
