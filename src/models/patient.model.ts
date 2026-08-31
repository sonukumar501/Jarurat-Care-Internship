import { PatientInterface } from "@/schema-types/patient.interface";
import { patientSchema } from "@/schema/patient.schema";
import mongoose from "mongoose";

export const patientModel =
  (mongoose.models.Patient as mongoose.Model<PatientInterface>) ||
  mongoose.model<PatientInterface>("Patient", patientSchema);
