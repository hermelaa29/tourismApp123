import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { admin } from "../middleware/adminMiddleware.js";

import {
  getAllUsers,
  getUserById,
  deleteUser,
  getAllBookingsAdmin,
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", protect, admin, getAllUsers);
router.get("/users/:id", protect, admin, getUserById);
router.delete("/users/:id", protect, admin, deleteUser);

router.get("/bookings", protect, admin, getAllBookingsAdmin);

export default router;