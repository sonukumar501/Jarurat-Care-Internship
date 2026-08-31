import { Document } from "mongoose";
import { HelpWithInterface } from "./helpWith.interface";
export interface PatientInterface extends Document{
  name: string;
  email: string;
  contact: string;
  helpWith: HelpWithInterface[];
}
