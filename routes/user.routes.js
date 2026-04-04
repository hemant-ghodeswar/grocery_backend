import express from "express";
import {
  isAuthUser,
  loginUser,
  registerUser,
  userLogout,
} from "../controller/user.controller.js";
import { authUser } from "../middleware/authUser.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/loginUser", loginUser);
router.get("/userLogout", authUser, userLogout);
router.get("/is-Auth", authUser, isAuthUser);

export default router;
