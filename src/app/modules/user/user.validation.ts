import { z } from "zod";
import { IsActive, Role } from "./user.interface";

/* ---------------- ENUMS ---------------- */
const isActiveEnum = z.nativeEnum(IsActive);
const roleEnum = z.nativeEnum(Role);

/* ---------------- USER CREATE VALIDATION ---------------- */
export const UserZodValidation = z.object({

    name: z
      .string()
      .nonempty("Name is required"),
    email: z
      .string()
      .nonempty("Email is required")
      .email("Invalid email address"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .optional(),
    phone: z
      .string()
      .regex(/^(\+8801[0-9]{9})$/, "Phone number must be a valid Bangladeshi number")
      .optional(),
    picture: z.string().url("Invalid image URL").optional(),
    address: z.string().optional(),
    isDeleted: z.boolean().optional().default(false),
    isActive: isActiveEnum.optional().default(IsActive.ACTIVE),
    isVerified: z.boolean().optional().default(false),
    role: roleEnum.optional().default(Role.USER),

});



