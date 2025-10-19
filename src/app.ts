import express, { Application, Request, Response } from "express";
import globalErrorHandler from "./app/middleware/globalErrorHandler";
import notFound from "./app/middleware/notFound";
// import router from "./app/routes";
import cors from "cors";
import { UserRoutes } from "./app/modules/user/user.route";
import { AuthRoutes } from "./app/auth/auth.route";
import { DestinationRoutes } from "./app/modules/destination/destination.route";
import { ActivityRoutes } from "./app/modules/activity/activity.route";
import { TourRoutes } from "./app/modules/tour/tour.route";
import { BookingRoutes } from "./app/modules/booking/booking.route";

export const app: Application = express();

// middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/v1", UserRoutes);
app.use("/api/v1", AuthRoutes);  // /login

app.use("/api/v1/destinations", DestinationRoutes);
app.use("/api/v1/activities", ActivityRoutes);
app.use("/api/v1/tours", TourRoutes);
app.use("/api/v1/bookings", BookingRoutes);

// test route
app.get("/", (req: Request, res: Response) => {
  res.send("Tour Booking API is running 🚀");
});

// global error handler
app.use(globalErrorHandler);

// not found handler
app.use(notFound);


