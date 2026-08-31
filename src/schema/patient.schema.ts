import { Schema } from "mongoose";
import type { PatientInterface } from "@/schema-types/patient.interface";
import { helpWithSchema } from "./helpWith.schema";

export const patientSchema: Schema<PatientInterface> = new Schema({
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
  helpWith: [helpWithSchema]
});
  