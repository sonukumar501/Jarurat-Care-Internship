import { z } from "zod";

export const volunteerValidation = z.object({
  name: z.string().min(3, "Invalid name"),
  email: z.email("Invalid email"),
  contact: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid Indian mobile number"),
  helpWith: z.string().min(10, "Please describe how you would like to help"),
});
