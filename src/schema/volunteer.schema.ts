import { Schema } from "mongoose";
import { VolunteerInterface } from "@/schema-types/volunteer.interface";
import { helpWithSchema } from "./helpWith.schema";

export const volunteerSchema: Schema<VolunteerInterface> = new Schema({
  name: {
    type: String,
    required: [true, "Patient name is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
  },
  contact: {
    type: String,
    required: [true, "Contact is required"],
  },
  helpWith: [helpWithSchema],
});
