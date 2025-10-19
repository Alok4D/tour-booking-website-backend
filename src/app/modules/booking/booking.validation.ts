import { z } from "zod";
import { BookingStatus } from "./booking.interface";

const statusEnum = z.nativeEnum(BookingStatus);

export const BookingZodValidation = z.object({
  body: z.object({
    tour: z.string().nonempty("Tour ID is required"),
    nidNumber: z.string().nonempty("NID Number is required"),
    bookingDate: z.string().nonempty("Booking date is required"),
    status: statusEnum.optional().default(BookingStatus.PENDING),
  }),
});
