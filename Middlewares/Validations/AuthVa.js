
import { body } from "express-validator";

const phoneNumberValidator = body("phoneNumber")
  .trim()
  .notEmpty()
  .withMessage("Phone number is required")
  .matches(/^(?:\+98|0)?9\d{9}$/)
  .withMessage("Invalid phone number format");

const passwordValidator = body("password")
  .notEmpty()
  .withMessage("Password is required")
  .matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/)
  .withMessage(
    "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number",
  );

const codeValidator = body("code")
  .notEmpty()
  .withMessage("Verification code is required")
  .isString()
  .withMessage("Verification code must be a string");

export const authValidator = [phoneNumberValidator];

export const loginWithPasswordValidator = [
  phoneNumberValidator,
  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];

export const loginWithOtpValidator = [
  phoneNumberValidator,
  codeValidator,
];

export const resendCodeValidator = [phoneNumberValidator];

export const forgetPasswordValidator = [
  phoneNumberValidator,
  passwordValidator,
  codeValidator,
];
