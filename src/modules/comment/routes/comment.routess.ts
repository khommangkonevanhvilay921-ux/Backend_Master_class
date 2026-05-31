import { Router } from "express";
import { createCommentContreller, getCommentController } from "../controllers/comment.controllers";
import { authenticate } from "../../middlewares/auth.middlewares";

export const commnetRouter = Router();

commnetRouter.post("/", authenticate, createCommentContreller);
commnetRouter.get("/", authenticate, getCommentController);