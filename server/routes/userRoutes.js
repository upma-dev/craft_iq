import express from "express";
import {
  getPublishedCreation,
  getUserCreation,
  toggleLikeCreation,
  getComments,
  addComment,
  deleteComment,
  deleteCreation,
} from "../controllers/userController.js";
import { auth } from "../middlewares/auth.js";

const userRouter = express.Router();

userRouter.get("/get-user-creations", auth, getUserCreation);
userRouter.get("/get-published-creations", auth, getPublishedCreation);
userRouter.post("/toggle-like-creation", auth, toggleLikeCreation);

// Comment routes
userRouter.get("/comments/:creationId", auth, getComments);
userRouter.post("/add-comment", auth, addComment);
userRouter.delete("/comments/:commentId", auth, deleteComment);
userRouter.delete("/creations/:creationId", auth, deleteCreation);

export default userRouter;
