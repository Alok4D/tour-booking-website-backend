import { Booking } from "./booking.model";
import { IBooking } from "./booking.interface";

const createBooking = async (payload: IBooking) => {
  const booking = await Booking.create(payload);
  return booking;
};

const getUserBookings = async (userId: string) => {
  const bookings = await Booking.find({ user: userId })
    .populate("tour")
    .populate("user");
  return bookings;
};

const getAllBookings = async () => {
  const bookings = await Booking.find({})
    .populate("tour")
    .populate("user");
  const total = await Booking.countDocuments();
  return { data: bookings, meta: { total } };
};

export const BookingService = {
  createBooking,
  getUserBookings,
  getAllBookings,
};
