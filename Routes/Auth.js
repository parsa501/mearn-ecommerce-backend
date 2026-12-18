import express from "express";
import {
  auth,
  loginWithPassword,
  loginWithOtp,
  resendCode,
  forgetPassword,
} from "../Controllers/AuthCn.js";
import {
  authValidator,
  loginWithPasswordValidator,
  loginWithOtpValidator,
  resendCodeValidator,
  forgetPasswordValidator,
} from "../Middlewares/Validations/AuthVa.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const authRouter = express.Router();

authRouter.route("/").post(authValidator, exportValidation, auth);

authRouter
  .route("/login-password")
  .post(loginWithPasswordValidator, exportValidation, loginWithPassword);

authRouter
  .route("/login-otp")
  .post(loginWithOtpValidator, exportValidation, loginWithOtp);

authRouter
  .route("/resend-code")
  .post(resendCodeValidator, exportValidation, resendCode);

authRouter
  .route("/forget-password")
  .post(forgetPasswordValidator, exportValidation, forgetPassword);

export default authRouter;
