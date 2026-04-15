import Booking from "../models/Booking.js";

// CREATE BOOKING
export const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      user: req.user._id,
      destination: req.body.destination,
      date: req.body.date,
      guests: req.body.guests,
    });

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// USER BOOKINGS
export const getUserBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id });
  res.json(bookings);
};

// SINGLE BOOKING
export const getBookingById = async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) return res.status(404).json({ message: "Not found" });

  res.json(booking);
};

// UPDATE
export const updateBooking = async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) return res.status(404).json({ message: "Not found" });

  booking.destination = req.body.destination || booking.destination;
  booking.date = req.body.date || booking.date;
  booking.guests = req.body.guests || booking.guests;

  const updated = await booking.save();
  res.json(updated);
};

// DELETE
export const deleteBooking = async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

// ADMIN ALL BOOKINGS
export const getAllBookings = async (req, res) => {
  const bookings = await Booking.find().populate("user", "name email");
  res.json(bookings);
};