import { z } from "zod";

export const ActivityZodValidation = z.object({
  body: z.object({
    name: z.string().nonempty("Activity name is required"),
    description: z.string().nonempty("Description is required"),
    image: z.string().url("Image must be a valid URL").optional(),
  }),
});
