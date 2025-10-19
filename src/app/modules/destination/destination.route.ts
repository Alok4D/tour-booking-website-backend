import { Router } from "express";
import { checkAuth } from "../../middleware/checkAuth";
import validateRequest from "../../middleware/validateRequest";
import { DestinationController } from "./destination.controller";
import { Role } from "../user/user.interface";
import { DestinationZodValidation } from "./destination.validation";


const router = Router();

// Admin only routes
router.post("/", checkAuth(Role.ADMIN), validateRequest(DestinationZodValidation), DestinationController.createDestination);
router.put("/:id", checkAuth(Role.ADMIN), validateRequest(DestinationZodValidation), DestinationController.updateDestination);
router.delete("/:id", checkAuth(Role.ADMIN), DestinationController.deleteDestination);

// Public routes // user
router.get("/", DestinationController.getAllDestinations);
router.get("/:id", DestinationController.getDestinationById);

export const DestinationRoutes = router;
