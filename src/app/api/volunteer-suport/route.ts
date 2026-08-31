import { connectToDb } from "@/lib/dbConnection";
import { volunteerModel } from "@/models/volunteer.model";
import { volunteerValidation } from "@/lib/validation/volunteer-validation";
import { sendAcknowledgment } from "@/helper/sendAcknowledgementEmail";
import { ACKNOWLEDGMENT_MESSAGE } from "@/lib/constants/acknowledgment";
import { HelpWithInterface } from "@/schema-types/helpWith.interface";
import { helpWithHelperFunction } from "@/schema/helpWith.schema";
export async function POST(request: Request) {
  await connectToDb();
  try {
    const body = await request.json();
    const validationResult = volunteerValidation.safeParse(body);
    if (!validationResult.success) {
      return Response.json({
        success: false,
        message: "Validation failed",
        errors: validationResult.error.issues,
      });
    }
    const { name, email, contact, helpWith } = validationResult.data;

    const existingVolunteer = await volunteerModel.findOne({ email });
    if (existingVolunteer) {
      const query = { content: helpWith, createdAt: new Date() };
      existingVolunteer.helpWith.push(query as HelpWithInterface);
      const emailResponse = await sendAcknowledgment(
        existingVolunteer.name,
        existingVolunteer.email,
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
            "Volunteer with this email already exists. Help request has been added to the existing volunteer.",
        },
        { status: 200 },
      );
    }

    const volunteer = new volunteerModel({
      name,
      email,
      contact,
      helpWith: [helpWithHelperFunction(helpWith)],
    });
    await volunteer.save();
    if (!volunteer) {
      return Response.json(
        {
          success: false,
          message: "Something went wrong",
        },
        { status: 500 },
      );
    }
    const emailResponse = await sendAcknowledgment(
      volunteer.name,
      volunteer.email,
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
        message: "Volunteer registered successfully",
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
