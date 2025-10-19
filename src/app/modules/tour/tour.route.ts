import { Router } from "express";
import { TourController } from "./tour.controller";
import validateRequest from "../../middleware/validateRequest";
import { TourZodValidation } from "./tour.validation";
import { checkAuth } from "../../middleware/checkAuth";
import { Role } from "../user/user.interface";

const router = Router();

// Admin-only routes
router.post("/", checkAuth(Role.ADMIN), validateRequest(TourZodValidation), TourController.createTour);
router.put("/:id", checkAuth(Role.ADMIN), validateRequest(TourZodValidation), TourController.updateTour);
router.delete("/:id", checkAuth(Role.ADMIN), TourController.deleteTour);

// Public routes
router.get("/", TourController.getAllTours);
router.get("/:id", TourController.getTourById);

export const TourRoutes = router;
