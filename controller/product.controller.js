import Product from "../modals/product.modals.js";
// import { v2 as cloudinary } from "cloudinary";

export const addProduct = async (req, res) => {
  try {
    const { name, description, price, offerPrice, category } = req.body;
    const image = req?.files?.map((file) => file.filename);
    if (
      !name ||
      !description ||
      !price ||
      !offerPrice ||
      !category ||
      !image ||
      image.length === 0
    ) {
      return res
        .status(400)
        .json({ message: "All field include image are required" });
    }
    // const images = req.files;
    // let imageUrl = await Promise.all(
    //   images.map(async (item) => {
    //     let result = await cloudinary.uploader.upload(item.path, {
    //       resource_type: "image",
    //     });
    //     return result.secure_url;
    //   }),
    // );
    await Product.create({
      name,
      description,
      price,
      offerPrice,
      category,
      image,
    });
    return res.status(201).json({
      message: "Product added successfully",
      success: true,
    });
  } catch (error) {
    console.log(error, "errror");
    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};

export const getProduct = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.status(200).json({
      products,
      success: true,
    });
  } catch (error) {
    console.log("error:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.body;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(400).json({
        message: "Product is out of stock",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Product Data fatced",
      success: true,
    });
  } catch (error) {
    console.log("error:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;
    const product = await Product.findByIdAndUpdate(
      id,
      { inStock },
      { new: true },
    );
    if (!product) {
      return res
        .status(404)
        .json({ message: "Product not found", success: false });
    }
    return res
      .status(200)
      .json({ message: "Stock updated successfully", success: true, product });
  } catch (error) {
    console.log("error:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
