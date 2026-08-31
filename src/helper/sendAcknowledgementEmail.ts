import { Resend } from "resend";
import AcknowledgementEmail from "../../email/AcknowledgementEmail";
import type { ApiResponse } from "@/types/api-response/apiResponse";
const resend = new Resend(process.env.RESEND_API_KEY);

export const sendAcknowledgment = async (
  username: string,
  email: string,
  acknowledgementMessage: string,
): Promise<ApiResponse> => {
  try {
      await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "We’ve Received Your Request – Jarurat Care",
      react: AcknowledgementEmail({ username, acknowledgementMessage }),
    });
    return {
      success: true,
      statuscode: 200,
      message: "Acknowledgement email sent successfully",
    };
  } catch (error) {
    console.log("Error 500 something went wrong while sending email", error);
    return {
      success: false,
      statuscode: 500,
      message: "Something went wrong while sending verification email",
    };
  }
};
