import { Request, Response } from "express";
import { BookingService } from "./booking.service";
import catchAsync from "../../utlis/catchAsync";
import sendResponse from "../../utlis/sendResponse";

// User books a tour
const createBooking = catchAsync(async (req: Request, res: Response) => {
  const payload = { ...req.body, user: req.user.userId }; // userId from JWT
  const booking = await BookingService.createBooking(payload);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Booking created successfully",
    data: booking,
  });
});

// User gets own bookings
const getUserBookings = catchAsync(async (req: Request, res: Response) => {
  const bookings = await BookingService.getUserBookings(req.user.userId);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User bookings fetched successfully",
    data: bookings,
  });
});

// Admin gets all bookings
const getAllBookings = catchAsync(async (req: Request, res: Response) => {
  const bookings = await BookingService.getAllBookings();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "All bookings fetched successfully",
    data: bookings,
  });
});

export const BookingController = {
  createBooking,
  getUserBookings,
  getAllBookings,
};
