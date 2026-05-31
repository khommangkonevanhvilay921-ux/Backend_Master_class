import { Router } from "express";
import { createUserController, deleteUserController, getUserByIdController, getUsersController, updateUserController } from "../controller/user.controllers";
import { authenticate, authorize } from "../../middlewares/auth.middlewares";

export const userRouter = Router();

userRouter.post("/",authenticate, authorize("admin") , createUserController);

userRouter.get("/", getUsersController);

userRouter.get("/:id", getUserByIdController);

userRouter.patch("/:id", updateUserController);

userRouter.delete("/:id", deleteUserController);