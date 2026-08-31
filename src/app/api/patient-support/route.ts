import { connectToDb } from "@/lib/dbConnection";
import { patientModel } from "@/models/patient.model";
import { patientValidation } from "@/lib/validation/patient-validation";
import { sendAcknowledgment } from "@/helper/sendAcknowledgementEmail";
import { ACKNOWLEDGMENT_MESSAGE } from "@/lib/constants/acknowledgment";
import { HelpWithInterface } from "@/schema-types/helpWith.interface";
import {helpWithHelperFunction} from "@/schema/helpWith.schema";
export async function POST(request: Request) {
  await connectToDb();
  try {
    const body = await request.json();
    const validationResult = patientValidation.safeParse(body);
    if (!validationResult.success) {
      return Response.json({
        success: false,
        message: "Validation failed",
        errors: validationResult.error.issues,
      });
    }
    const { name, email, contact, helpWith } = validationResult.data;

    const existingPatient = await patientModel.findOne({ email });
    if (existingPatient) {
      const query = { content: helpWith, createdAt: new Date() };
      existingPatient.helpWith.push(query as HelpWithInterface);

      const emailResponse = await sendAcknowledgment(
        existingPatient.name,
        existingPatient.email,
        ACKNOWLEDGMENT_MESSAGE,
      );
      if (!emailResponse.success) {
        return Response.json(
          {
            success: false,
            message: emailResponse.message,
          },
          {
            status: 500,
          },
        );
      }
      return Response.json(
        {
          success: true,
          message:
            "Patient with this email already exists. Help request has been added to the existing patient.",
        },
        { status: 200 },
      );
    }

    const patient = new patientModel({
      name,
      email,
      contact,
      helpWith: [helpWithHelperFunction(helpWith)],
    });
    await patient.save();
    if (!patient) {
      return Response.json(
        {
          success: false,
          message: "Something went wrong",
        },
        { status: 500 },
      );
    }
    const emailResponse = await sendAcknowledgment(
      patient.name,
      patient.email,
      ACKNOWLEDGMENT_MESSAGE,
    );
    if (!emailResponse.success) {
      return Response.json(
        {
          success: false,
          message: emailResponse.message,
        },
        {
          status: 500,
        },
      );
    }
    return Response.json(
      {
        success: true,
        message: "Patient registered successfully",
      },
      { status: 201 },
    );
  } catch (error) {
    console.log("Error 500 something went wrong", error);
    return Response.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 },
    );
  }
}
