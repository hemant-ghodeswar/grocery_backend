import jwt from "jsonwebtoken";

export const authUser = async (req, res, next) => {
  try {
    const { token } = await req?.cookies;
    if (!token) {
      return res.status(401).json({ message: "unauthorized", success: false });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id;
    next();
  } catch (err) {
    console.log("Authentication Error", err);
    return res.status(401).json({ message: "unauthorised", success: false });
  }
};
