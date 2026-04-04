import express from "express";
import { getUserCart, updatedCart } from "../controller/cart.conroller.js";
import { authUser } from "../middleware/authUser.js";

const router = express.Router();

router.post("/update", authUser, updatedCart);
router.get("/get-cart", authUser, getUserCart);

export default router;
