import dotenv from "dotenv";
dotenv.config();

import sql from "./configs/db.js";

async function addLikesColumn() {
  try {
    await sql`ALTER TABLE creations ADD COLUMN IF NOT EXISTS likes TEXT[] DEFAULT '{}'`;
    console.log("Likes column added successfully");
  } catch (error) {
    console.error("Error adding likes column:", error);
  } finally {
    process.exit(0);
  }
}

addLikesColumn();
