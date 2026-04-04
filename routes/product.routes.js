import express from "express";

import { authSeller } from "../middleware/authSeller.js";
import { upload } from "../config/multer.js";
import {
  addProduct,
  changeStock,
  getProduct,
  getProductById,
} from "../controller/product.controller.js";

const router = express.Router();
router.post(
  "/add-product",
  authSeller,
  upload.array("productImages", 4),
  addProduct,
);
router.get("/get-products", getProduct);
router.get("/id", getProductById);
router.post("/stock", authSeller, changeStock);

export default router;
