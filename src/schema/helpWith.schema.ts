import { Schema } from "mongoose";
import type { HelpWithInterface } from "@/schema-types/helpWith.interface";
export const helpWithSchema: Schema<HelpWithInterface> = new Schema({
  content: {
    type: String,
    required: [true, "Content is required"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const helpWithHelperFunction = (helpWith: string) => {
  return {
    content: helpWith,
    createdAt: new Date(),
  };
};
