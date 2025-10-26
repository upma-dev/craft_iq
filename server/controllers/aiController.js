// import OpenAI from "openai";
// import sql from "../configs/db.js";
// import { clerkClient } from "@clerk/express";
// import axios from "axios";
// // import { v2 as cloudinary } from "cloudinary";
// import { cloudinary } from "../configs/cloudinary.js";
// import fs from "fs";
// import pdf from "pdf-parse/lib/pdf-parse.js";

// const AI = new OpenAI({
//   apiKey: process.env.GEMINI_API_KEY,
//   baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
// });
// export const generateArticle = async (req, res) => {
//   try {
//     const { userId } = req.auth();
//     const { prompt, length } = req.body;
//     const plan = req.plan;
//     const free_usage = req.free_usage;

//     if (plan !== "premium" && free_usage >= 10) {
//       return res.json({
//         success: false,
//         message: "Limit reached. Upgrade to continue.",
//       });
//     }

//     const response = await AI.chat.completions.create({
//       model: "gemini-2.0-flash",
//       messages: [
//         {
//           role: "user",
//           content: prompt,
//         },
//       ],
//       temperature: 0.7,
//       max_tokens: length,
//     });

//     const content = response.choices[0].message.content;

//     await sql`INSERT INTO creations (user_id, prompt, content, type) 
//         VALUES (${userId}, ${prompt}, ${content}, 'article')`;

//     if (plan !== "premium") {
//       await clerkClient.users.updateUserMetadata(userId, {
//         privateMetadata: {
//           free_usage: free_usage + 1,
//         },
//       });
//     }

//     res.json({ success: true, content });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// export const generateBlogTitle = async (req, res) => {
//   try {
//     const { userId } = req.auth();
//     const { prompt } = req.body;
//     const plan = req.plan;
//     const free_usage = req.free_usage;

//     if (plan !== "premium" && free_usage >= 10) {
//       return res.json({
//         success: false,
//         message: "Limit reached. Upgrade to continue.",
//       });
//     }

//     const response = await AI.chat.completions.create({
//       model: "gemini-2.0-flash",
//       messages: [
//         {
//           role: "user",
//           content: prompt,
//         },
//       ],
//       temperature: 0.7,
//       max_tokens: 100,
//     });

//     const content = response.choices[0].message.content;

//     await sql`INSERT INTO creations (user_id, prompt, content, type) 
//         VALUES (${userId}, ${prompt}, ${content}, 'blog-title')`;

//     if (plan !== "premium") {
//       await clerkClient.users.updateUserMetadata(userId, {
//         privateMetadata: {
//           free_usage: free_usage + 1,
//         },
//       });
//     }

//     res.json({ success: true, content });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// export const generateImage = async (req, res) => {
//   try {
//     const { userId } = req.auth();
//     const { prompt, publish } = req.body;
//     const plan = req.plan;

//     if (plan !== "premium") {
//       return res.json({ success: false, message: "Only for premium users" });
//     }

//     const formData = new FormData();
//     formData.append("prompt", prompt);

//     const { data } = await axios.post(
//       "https://clipdrop-api.co/text-to-image/v1",
//       formData,
//       {
//         headers: { "x-api-key": process.env.CLIPDROP_API_KEY },
//         responseType: "arraybuffer",
//       }
//     );

//     const base64Image = `data:image/png;base64,${Buffer.from(
//       data,
//       "binary"
//     ).toString("base64")}`;

//     const { secure_url } = await cloudinary.uploader.upload(base64Image);

//     await sql`INSERT INTO creations (user_id, prompt, content, type, publish) 
//         VALUES (${userId}, ${prompt}, ${secure_url}, 'image', ${
//       publish ?? false
//     })`;

//     res.json({ success: true, content: secure_url });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// // export const removeImageBackground = async ( req, res )=>{

// //     try {
// //         const { userId } = req.auth();
// //         const plan = req.plan;
// //         const  image  = req.file;
        
// //         if(plan !== 'premium'){
// //             return res.json({ success: false, message: "This feature is only available for premium subscriptions" })
// //         }

// //         //using cloudinary api for removing the background in image

// //         const { secure_url } = await cloudinary.uploader.upload(image.path, {
// //             transformation: [
// //                 {
// //                     effect: 'background_removal',
// //                     background_removal: 'remove_the_background'
// //                 }
// //             ]
// //         })
        
// //         await sql` INSERT INTO creations (user_id, prompt, content, type) VALUES (${userId}, 'Remove background from image', ${secure_url}, 'image')`;

// //         res.json({ success: true, content: secure_url })

        

// //     } catch (error) {
// //         console.log(error.message);
// //         res.json({success: false, message: error.message})
        
// //     }

// // }


// export const removeImageBackground = async (req, res) => {
//   try {
//     const { userId } = req.auth();
//     const plan = req.plan;
//     const image = req.file;

//     if (plan !== "premium") {
//       return res.json({
//         success: false,
//         message: "This feature is only available for premium subscriptions",
//       });
//     }

//     if (!image) {
//       return res.status(400).json({ success: false, message: "No file uploaded" });
//     }

//     // Upload buffer to Cloudinary and remove background
//     const result = await new Promise((resolve, reject) => {
//       const uploadStream = cloudinary.uploader.upload_stream(
//         {
//           folder: "removed_backgrounds",
//           background_removal: "cloudinary_ai",
//           resource_type: "image",
//         },
//         (error, result) => {
//           if (error) reject(error);
//           else resolve(result);
//         }
//       );

//       uploadStream.end(image.buffer); // ✅ send buffer, not path
//     });

//     // Save to DB
//     await sql`INSERT INTO creations (user_id, prompt, content, type) 
//       VALUES (${userId}, 'Remove background from image', ${result.secure_url}, 'image')`;

//     return res.status(200).json({
//       success: true,
//       message: "Background removed successfully",
//       url: result.secure_url,
//     });
//   } catch (error) {
//     console.error("Remove background error:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message || "Error removing background",
//     });
//   }
// };


// export const removeImageObject = async (req, res) => {
//   try {
//     const { userId } = req.auth();
//     const { object } = req.body;
//     const image = req.file; // ✅ multer will now get 'image' field
//     const plan = req.plan;

//     if (plan !== "premium") {
//       return res.json({ success: false, message: "Only for premium users" });
//     }

//     if (!image) {
//       return res.status(400).json({ success: false, message: "No file uploaded" });
//     }

//     // ✅ Upload image buffer to Cloudinary with object removal
//     const result = await new Promise((resolve, reject) => {
//       const uploadStream = cloudinary.uploader.upload_stream(
//         {
//           folder: "removed_objects",
//           transformation: [
//             { effect: `gen_remove:${object}` }
//           ],
//           resource_type: "image",
//         },
//         (error, result) => {
//           if (error) reject(error);
//           else resolve(result);
//         }
//       );

//       uploadStream.end(image.buffer); // send buffer, not path
//     });

//     // ✅ Save result in database
//     await sql`INSERT INTO creations (user_id, prompt, content, type)
//       VALUES (${userId}, ${`Removed ${object} from image`}, ${result.secure_url}, 'image')`;

//     return res.status(200).json({
//       success: true,
//       message: "Object removed successfully",
//       content: result.secure_url,
//     });

//   } catch (error) {
//     console.error("Remove image object error:", error);
//     return res.status(500).json({ success: false, message: error.message });
//   }
// };




// export const removeImageObject = async (req, res) => {
//   try {
//     const { userId } = req.auth();
//     const { object } = req.body;
//     const  image  = req.file;
//     const plan = req.plan;

//     if (plan !== "premium") {
//       return res.json({ success: false, message: "Only for premium users" });
//     }

//     const { public_id } = await cloudinary.uploader.upload(image.path);

//     const imageUrl = cloudinary.url(public_id, {
//       transformation: [
//         {
//           effect: `gen_remove:${object}`,
//         },
//       ],
//       resource_type: "image",
//     });

//     await sql`INSERT INTO creations (user_id, prompt, content, type) 
//         VALUES (${userId}, ${`Removed ${object} from image`}, ${imageUrl}, 'image')`;

//     res.json({ success: true, content: imageUrl });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// export const resumeReview = async (req, res) => {
//   try {
//     const { userId } = req.auth();
//     const resume = req.file;
//     const plan = req.plan;

//     if (plan !== "premium") {
//       return res.json({ success: false, message: "Only for premium users" });
//     }

//     if (!resume) {
//       return res.status(400).json({ success: false, message: "No resume uploaded" });
//     }

//     if (resume.size > 5 * 1024 * 1024) {
//       return res.json({ success: false, message: "Resume must be less than 5MB" });
//     }

//     // ✅ Use buffer directly
//     const pdfData = await pdf(resume.buffer);

//     const prompt = `Review the following resume and provide constructive feedback on its strengths, weaknesses, and areas for improvement. Resume content:\n\n${pdfData.text}`;

//     const response = await AI.chat.completions.create({
//       model: "gemini-2.0-flash",
//       messages: [{ role: "user", content: prompt }],
//       temperature: 0.7,
//       max_tokens: 1000,
//     });

//     const content = response.choices[0].message.content;

//     // Save to DB
//     await sql`INSERT INTO creations (user_id, prompt, content, type)
//       VALUES (${userId}, 'Review the uploaded Resume', ${content}, 'resume-review')`;

//     return res.json({ success: true, content });

//   } catch (error) {
//     console.error("Resume review error:", error);
//     return res.status(500).json({ success: false, message: error.message });
//   }
// };


import OpenAI from "openai";
import sql from "../configs/db.js";
import { clerkClient } from "@clerk/express";
import axios from "axios";
// import { v2 as cloudinary } from "cloudinary";
import { cloudinary } from "../configs/cloudinary.js";
import fs from "fs";
import pdf from "pdf-parse/lib/pdf-parse.js";
import { Readable } from "stream";
//
import FormData from "form-data";

const AI = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});


// ====================== 🧠 GENERATE ARTICLE ======================
export const generateArticle = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, length } = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue.",
      });
    }

    const response = await AI.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: length,
    });

    const content = response.choices[0].message.content;

    await sql`INSERT INTO creations (user_id, prompt, content, type) 
              VALUES (${userId}, ${prompt}, ${content}, 'article')`;

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: { free_usage: free_usage + 1 },
      });
    }

    res.json({ success: true, content });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


// ====================== 🧠 GENERATE BLOG TITLE ======================
export const generateBlogTitle = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt } = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue.",
      });
    }

    const response = await AI.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 100,
    });

    const content = response.choices[0].message.content;

    await sql`INSERT INTO creations (user_id, prompt, content, type) 
              VALUES (${userId}, ${prompt}, ${content}, 'blog-title')`;

    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: { free_usage: free_usage + 1 },
      });
    }

    res.json({ success: true, content });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


// ====================== 🎨 GENERATE IMAGE ======================
export const generateImage = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, publish } = req.body;
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({ success: false, message: "Only for premium users" });
    }

    const formData = new FormData();
    formData.append("prompt", prompt);

    const { data } = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: { "x-api-key": process.env.CLIPDROP_API_KEY },
        responseType: "arraybuffer",
      }
    );

    const base64Image = `data:image/png;base64,${Buffer.from(data, "binary").toString("base64")}`;
    const { secure_url } = await cloudinary.uploader.upload(base64Image);

    await sql`INSERT INTO creations (user_id, prompt, content, type, publish) 
              VALUES (${userId}, ${prompt}, ${secure_url}, 'image', ${publish ?? false})`;

    res.json({ success: true, content: secure_url });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


export const removeImageBackground = async (req, res) => {
  try {
    const {userId} = req.auth();
    const image = req.file;
    const plan = req.plan;
    

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "This feature is only available for premium subscriptions",
      });
    }

    if (!image) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    // ❌ OLD CLOUDINARY AI APPROACH (Doesn't work - requires paid add-on)
    // const result = await new Promise((resolve, reject) => {
    //   const uploadStream = cloudinary.uploader.upload_stream(
    //     {
    //       folder: "removed_backgrounds",
    //       background_removal: "cloudinary_ai", // ❌ Requires paid add-on
    //       resource_type: "image",
    //     },
    //     (error, result) => {
    //       if (error) reject(error);
    //       else resolve(result);
    //     }
    //   );
    //   uploadStream.end(image.buffer);
    // });

    // ❌ OLD JSON APPROACH (Doesn't work - ClipDrop requires FormData)
    // const fileBase64 = image.buffer.toString("base64");
    // const fileUri = `data:${image.mimetype};base64,${fileBase64}`;
    // const response = await axios.post(
    //   "https://clipdrop-api.co/remove-background/v1",
    //   { image_file: fileUri },
    //   {
    //     headers: {
    //       "x-api-key": process.env.CLIPDROP_API_KEY,
    //       "Content-Type": "application/json",
    //     },
    //     responseType: "arraybuffer",
    //   }
    // );

    // ✅ NEW CLIPDROP API APPROACH - Using FormData (Required format)
    const formData = new FormData();
    formData.append('image_file', image.buffer, {
      filename: image.originalname || 'image.png',
      contentType: image.mimetype
    });

    // 🌐 Call ClipDrop API to remove background
    const response = await axios.post(
      "https://clipdrop-api.co/remove-background/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API_KEY,
          ...formData.getHeaders()
        },
        responseType: "arraybuffer",
      }
    );

    // ☁️ Upload result to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: "removed_backgrounds" },
        (error, result) => {
          if (error) {
            console.error("Cloudinary upload error:", error);
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

      // Create a readable stream from the buffer
      const bufferStream = Readable.from(Buffer.from(response.data));
      bufferStream.pipe(uploadStream);
    });

    // Save to DB
    await sql`INSERT INTO creations (user_id, prompt, content, type) 
      VALUES (${userId}, 'Remove background from image', ${uploadResult.secure_url}, 'image')`;

    return res.status(200).json({
      success: true,
      message: "Background removed successfully",
      content: uploadResult.secure_url,
    });
  } catch (error) {
    console.error("Remove background error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Error removing background",
    });
  }
};


export const removeImageObject = async (req, res) => {
  try {
    const {userId} = req.auth();
    const {object} = req.body;
    const image = req.file;
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({success: false, message: "Only for premium users" });
    }

    if (!image) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    // Upload buffer to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "removed_objects",
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      uploadStream.end(image.buffer);
    });

    const imageUrl = cloudinary.url(result.public_id, {
      transformation: [
        {
          effect: `gen_remove:${object}`,
        }
      ],
      resource_type: "image",
    });

    await sql`INSERT INTO creations (user_id, prompt, content, type) 
        VALUES (${userId}, ${`Removed ${object} from image`}, ${imageUrl}, 'image')`;

    res.json({ success: true, content: imageUrl});
  } catch (error) {
    console.log(error.message)
    res.json({ success: false, message: error.message });
  }
};


// ====================== 📄 RESUME REVIEW ======================
export const resumeReview = async (req, res) => {
  try {
    const { userId } = req.auth();
    const resume = req.file;
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({ success: false, message: "Only for premium users" });
    }

    if (!resume) {
      return res.status(400).json({ success: false, message: "No resume uploaded" });
    }

    if (resume.size > 5 * 1024 * 1024) {
      return res.json({ success: false, message: "Resume must be less than 5MB" });
    }

    const pdfData = await pdf(resume.buffer);

    const prompt = `Review the following resume and provide constructive feedback on its strengths, weaknesses, and areas for improvement. Resume content:\n\n${pdfData.text}`;

    const response = await AI.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = response.choices[0].message.content;

    await sql`INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, 'Review the uploaded Resume', ${content}, 'resume-review')`;

    return res.json({ success: true, content });

  } catch (error) {
    console.error("Resume review error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};
  

