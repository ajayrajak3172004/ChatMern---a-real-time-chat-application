import nodemailer from "nodemailer";
import { emailLayout } from "../lib/emailLayout.js";

export const sendOTP = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject: "Your OTP Code for Verification",
    html: emailLayout.replace("{otp}",otp)
  });
};
