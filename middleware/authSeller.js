import jwt from "jsonwebtoken";

export const authSeller = async (req, res, next) => {
  try {
    const { sellerToken } = await req?.cookies;
    if (!sellerToken) {
      return res.status(401).json({ message: "unauthorized", success: false });
    }
    const decoded = jwt.verify(sellerToken, process.env.JWT_SECRET);
    if (decoded.email === process.env.SELLER_EMAIL) {
      next();
    }
  } catch (err) {
    console.log("Authentication Error", err);
    return res.status(401).json({ message: "unauthorised", success: false });
  }
};
