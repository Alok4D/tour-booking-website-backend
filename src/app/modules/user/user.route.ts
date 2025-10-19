import {  Router } from "express";
import { UserControllers } from "./user.controller";

import { Role } from "./user.interface";
import { checkAuth } from "../../middleware/checkAuth";
import validateRequest from "../../middleware/validateRequest";
import { UserZodValidation } from "./user.validation";


const router = Router();

// /api/v1

router.post("/register", validateRequest(UserZodValidation), UserControllers.createUser);
router.get("/all-users", checkAuth(Role.ADMIN), UserControllers.getAllUsers);

export const UserRoutes = router;
