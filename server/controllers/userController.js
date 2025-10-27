import sql from "../configs/db.js";

export const getUserCreation = async (req, res) => {
  try {
    const { userId } = req.auth();

    const creations =
      await sql`SELECT * FROM creations WHERE user_id = ${userId} ORDER BY created_at DESC`;

    res.json({ success: true, creations });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const getPublishedCreation = async (req, res) => {
  try {
    const creations =
      await sql`SELECT * FROM creations WHERE publish = true ORDER BY created_at DESC`;

    res.json({ success: true, creations });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const toggleLikeCreation = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { id } = req.body;

    const [creation] = await sql`SELECT * FROM creations WHERE id = ${id}`;

    if (!creation) {
      return res.json({ success: false, message: "Creation not found" });
    }

    const currentLikes = Array.isArray(creation.likes) ? creation.likes : [];
    const userIdStr = userId.toString();

    let updatedLikes;
    let message;

    if (currentLikes.includes(userIdStr)) {
      updatedLikes = currentLikes.filter((user) => user !== userIdStr);
      message = "Creation Unliked";
    } else {
      updatedLikes = [...currentLikes, userIdStr];
      message = "Creation liked";
    }

    const formattedArray = `{${updatedLikes.join(",")}}`;

    await sql`UPDATE creations SET likes = ${formattedArray}::text[] WHERE id = ${id}`;

    res.json({ success: true, message });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getComments = async (req, res) => {
  try {
    const { creationId } = req.params;

    const comments = await sql`
      SELECT * FROM comments
      WHERE creation_id = ${creationId}
      ORDER BY created_at DESC
    `;

    res.json({ success: true, comments });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const addComment = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { creationId, content } = req.body;

    if (!content || !content.trim()) {
      return res.json({
        success: false,
        message: "Comment content is required",
      });
    }

    // Get user info from Clerk
    const { clerkClient } = await import("@clerk/express");
    const user = await clerkClient.users.getUser(userId);

    const userName =
      user.firstName && user.lastName
        ? `${user.firstName} ${user.lastName}`
        : user.username || "Anonymous";

    const userImage = user.imageUrl || null;

    const [comment] = await sql`
      INSERT INTO comments (creation_id, user_id, user_name, user_image, content)
      VALUES (${creationId}, ${userId}, ${userName}, ${userImage}, ${content.trim()})
      RETURNING *
    `;

    res.json({
      success: true,
      message: "Comment added successfully",
      comment,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { commentId } = req.params;

    const [comment] = await sql`
      SELECT * FROM comments WHERE id = ${commentId}
    `;

    if (!comment) {
      return res.json({ success: false, message: "Comment not found" });
    }

    if (comment.user_id !== userId) {
      return res.json({
        success: false,
        message: "You can only delete your own comments",
      });
    }

    await sql`
      DELETE FROM comments WHERE id = ${commentId}
    `;

    res.json({ success: true, message: "Comment deleted successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const deleteCreation = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { creationId } = req.params;

    const [creation] = await sql`
      SELECT * FROM creations WHERE id = ${creationId}
    `;

    if (!creation) {
      return res.json({ success: false, message: "Creation not found" });
    }

    if (creation.user_id !== userId) {
      return res.json({
        success: false,
        message: "You can only delete your own creations",
      });
    }

    await sql`
      DELETE FROM creations WHERE id = ${creationId}
    `;

    res.json({ success: true, message: "Creation deleted successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
