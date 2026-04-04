import express from "express";
import { authSeller } from "../middleware/authSeller.js";
import { authUser } from "../middleware/authUser.js";
import {
  getAllOrders,
  getUserOrders,
  placedOrderCOD,
} from "../controller/order.controller.js";

const router = express.Router();

router.post("/cod", authUser, placedOrderCOD);
router.get("/user", authUser, getUserOrders);
router.get("/seller", authSeller, getAllOrders);

export default router;
