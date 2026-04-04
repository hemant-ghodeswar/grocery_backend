import Address from "../modals/address.modals.js";

export const addAddress = async (req, res) => {
  try {
    const userId = req.user;
    const {
      firstName,
      lastName,
      email,
      street,
      city,
      state,
      zipcode,
      country,
      phone,
    } = req.body.values;
    const addressData = {
      firstName,
      lastName,
      email,
      street,
      city,
      state,
      zipcode,
      country,
      phone,
      userId,
    };
    await Address.create(addressData);
    return res.status(201).json({
      message: "Address added successfully",
      success: true,
    });
  } catch (error) {
    console.log("error : ", error);
    return res
      .status(500)
      .json({ message: "Internal server error", success: false });
  }
};

export const getAddress = async (req, res) => {
  try {
    const userId = req.user;
    const address = await Address.find({ userId }).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      address,
    });
  } catch (error) {
    console.log("error : ", error);
    return res
      .status(500)
      .json({ message: "Internal server error", success: false });
  }
};
