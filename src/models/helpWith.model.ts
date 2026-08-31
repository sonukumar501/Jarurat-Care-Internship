import mongoose from "mongoose";
import type { HelpWithInterface } from "@/schema-types/helpWith.interface";
import { helpWithSchema } from "@/schema/helpWith.schema";

export const helpWithModel =
  (mongoose.models.HelpWith as mongoose.Model<HelpWithInterface>) ||
  mongoose.model<HelpWithInterface>("HelpWith", helpWithSchema);
