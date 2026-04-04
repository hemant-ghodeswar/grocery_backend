import express from "express";
import {
  isAuth,
  sellerLogin,
  sellerLogout,
} from "../controller/seller.controller.js";
import { authSeller } from "../middleware/authSeller.js";

const router = express.Router();

router.post("/sellerLogin", sellerLogin);
router.get("/isAuth", authSeller, isAuth);
router.get("/sellerLogout", authSeller, sellerLogout);

export default router;
