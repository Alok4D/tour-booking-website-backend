import { Router } from "express";
import { ActivityController } from "./activity.controller";
import { ActivityZodValidation } from "./activity.validation";
import validateRequest from "../../middleware/validateRequest";
import { checkAuth } from "../../middleware/checkAuth";
import { Role } from "../user/user.interface";

const router = Router();

// Admin-only routes
router.post("/", checkAuth(Role.ADMIN), validateRequest(ActivityZodValidation), ActivityController.createActivity);
router.put("/:id", checkAuth(Role.ADMIN), validateRequest(ActivityZodValidation), ActivityController.updateActivity);
router.delete("/:id", checkAuth(Role.ADMIN), ActivityController.deleteActivity);

// Public routes
router.get("/", ActivityController.getAllActivities);
router.get("/:id", ActivityController.getActivityById);

export const ActivityRoutes = router;
