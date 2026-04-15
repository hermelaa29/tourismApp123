import User from "../models/User.js";
import Booking from "../models/Booking.js";

// GET ALL USERS
export const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// GET USER
export const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  res.json(user);
};

// DELETE USER
export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};

// ADMIN BOOKINGS
export const getAllBookingsAdmin = async (req, res) => {
  const bookings = await Booking.find().populate("user", "name email");
  res.json(bookings);
};

export const getAllBookings = async (req, res) => {
  console.log("LOGIN USER:", req.user);

  const bookings = await Booking.find().populate("user", "name email");

  console.log("BOOKINGS:", bookings.length);

  res.json(bookings);
};