import User from "../modals/user.modals.js";

export const updatedCart = async (req, res) => {
  try {
    const userId = req.user;
    const { cartItem } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { cartItems: cartItem },
      { new: true },
    );
    if (!updatedUser) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }
    res.status(200).json({
      message: "Cart items updated succefully",
      success: true,
      updatedUser,
    });
  } catch (error) {
    console.log("error : ", error);
    return res
      .status(500)
      .json({ message: "Internal server error", success: false });
  }
};

export const getUserCart = async (req, res) => {
  try {
    const _id = req.user;
    const existingUser = await User.findById(_id).select("cartItems");

    if (existingUser) {
      return res.status(200).json({
        message: "Cart data fetched successfully",
        success: true,
        cart: existingUser.cartItems || {},
      });
    } else {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }
  } catch (error) {
    console.log("Error in getUserCart: ", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
