import { Document } from "mongoose";
import { HelpWithInterface } from "./helpWith.interface";
export interface VolunteerInterface extends Document {
  name: string;
  email: string;
  contact: string;
  helpWith: HelpWithInterface[];
}
