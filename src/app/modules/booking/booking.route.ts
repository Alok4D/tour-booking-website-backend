import { Router } from "express";
import { BookingController } from "./booking.controller";
import { BookingZodValidation } from "./booking.validation";
import validateRequest from "../../middleware/validateRequest";
import { checkAuth } from "../../middleware/checkAuth";
import { Role } from "../user/user.interface";

const router = Router();

// User-only routes
router.post("/", checkAuth(Role.USER), validateRequest(BookingZodValidation), BookingController.createBooking);
router.get("/", checkAuth(Role.USER), BookingController.getUserBookings);

// Admin-only route
router.get("/admin/all", checkAuth(Role.ADMIN), BookingController.getAllBookings);

export const BookingRoutes = router;
