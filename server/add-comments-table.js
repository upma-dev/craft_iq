import dotenv from "dotenv";
dotenv.config();

import sql from "./configs/db.js";

async function addCommentsTable() {
  try {
    // Create comments table
    await sql`
      CREATE TABLE IF NOT EXISTS comments (
        id SERIAL PRIMARY KEY,
        creation_id INTEGER NOT NULL REFERENCES creations(id) ON DELETE CASCADE,
        user_id TEXT NOT NULL,
        user_name TEXT,
        user_image TEXT,
        content TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Create index for better performance
    await sql`
      CREATE INDEX IF NOT EXISTS idx_comments_creation_id ON comments(creation_id)
    `;

    // Create index for user comments
    await sql`
      CREATE INDEX IF NOT EXISTS idx_comments_user_id ON comments(user_id)
    `;

    console.log("Comments table created successfully");
  } catch (error) {
    console.error("Error creating comments table:", error);
  } finally {
    process.exit(0);
  }
}

addCommentsTable();
