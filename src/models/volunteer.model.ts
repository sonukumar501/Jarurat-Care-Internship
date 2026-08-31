import mongoose from "mongoose";
import { VolunteerInterface } from "@/schema-types/volunteer.interface";
import { volunteerSchema } from "@/schema/volunteer.schema";

export const volunteerModel =
  (mongoose.models.Volunteer as mongoose.Model<VolunteerInterface>) ||
  mongoose.model<VolunteerInterface>("Volunteer", volunteerSchema);
