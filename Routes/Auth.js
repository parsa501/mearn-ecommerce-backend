
/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: User authentication and account access
 */

/**
 * @swagger
 * /api/auth:
 *   post:
 *     summary: Check authentication method
 *     description: |
 *       Checks whether a phone number belongs to an existing account
 *       and whether that account has a password.
 *       Sends a verification code when the user does not exist
 *       or does not have a password.
 *     tags: [Authentication]
 *     operationId: authenticateUser
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phoneNumber
 *             properties:
 *               phoneNumber:
 *                 type: string
 *                 example: "09123456789"
 *     responses:
 *       200:
 *         description: Authentication method determined successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 userExist:
 *                   type: boolean
 *                   example: true
 *                 passwordExist:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: login with password
 *       400:
 *         description: Phone number is missing or invalid
 *       403:
 *         description: User account is inactive
 *       500:
 *         description: Failed to send verification code
 *
 * /api/auth/login-password:
 *   post:
 *     summary: Login with password
 *     description: Authenticates an existing active user using their phone number and password. Returns a JWT token.
 *     tags: [Authentication]
 *     operationId: loginWithPassword
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phoneNumber
 *               - password
 *             properties:
 *               phoneNumber:
 *                 type: string
 *                 example: "09123456789"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: Password123
 *     responses:
 *       200:
 *         description: Login successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     user:
 *                       $ref: '#/components/schemas/AuthUser'
 *                     token:
 *                       type: string
 *                       description: JWT authentication token
 *                 message:
 *                   type: string
 *                   example: Login successfully
 *       400:
 *         description: Phone number or password is missing, or phone number is invalid
 *       401:
 *         description: Phone number or password is incorrect
 *       403:
 *         description: User account is inactive
 *
 * /api/auth/login-otp:
 *   post:
 *     summary: Login with verification code
 *     description: Verifies an SMS code and logs in an existing user or creates a new user. Creates a cart if the user does not have one. Returns a JWT token.
 *     tags: [Authentication]
 *     operationId: loginWithOtp
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phoneNumber
 *               - code
 *             properties:
 *               phoneNumber:
 *                 type: string
 *                 example: "09123456789"
 *               code:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Login successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     user:
 *                       $ref: '#/components/schemas/AuthUser'
 *                     token:
 *                       type: string
 *                       description: JWT authentication token
 *                 message:
 *                   type: string
 *                   example: Login successfully
 *       400:
 *         description: Phone number or verification code is missing, or phone number is invalid
 *       401:
 *         description: Invalid verification code
 *       403:
 *         description: User account is inactive
 *
 * /api/auth/resend-code:
 *   post:
 *     summary: Resend verification code
 *     description: Sends a new SMS verification code to the provided phone number.
 *     tags: [Authentication]
 *     operationId: resendVerificationCode
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phoneNumber
 *             properties:
 *               phoneNumber:
 *                 type: string
 *                 example: "09123456789"
 *     responses:
 *       200:
 *         description: Verification code resent successfully
 *       400:
 *         description: Phone number is missing or invalid
 *       403:
 *         description: User account is inactive
 *       500:
 *         description: Failed to send verification code
 *
 * /api/auth/forget-password:
 *   post:
 *     summary: Reset password
 *     description: Verifies the SMS code and sets a new password for an existing active user.
 *     tags: [Authentication]
 *     operationId: forgetPassword
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phoneNumber
 *               - password
 *               - code
 *             properties:
 *               phoneNumber:
 *                 type: string
 *                 example: "09123456789"
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *                 pattern: '^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$'
 *                 example: NewPassword123
 *               code:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Password reset successfully
 *       400:
 *         description: Missing fields, invalid phone number or password does not meet requirements
 *       401:
 *         description: Invalid verification code
 *       403:
 *         description: User account is inactive
 *       404:
 *         description: User not found
 *
 * components:
 *   schemas:
 *     AuthUser:
 *       type: object
 *       description: User information returned after successful login. Password is excluded.
 *       properties:
 *         _id:
 *           type: string
 *           example: 65f123456789abcdef123456
 *         fullname:
 *           type: string
 *           example: John Doe
 *         phoneNumber:
 *           type: string
 *           example: "09123456789"
 *         email:
 *           type: string
 *           example: john@example.com
 *         role:
 *           type: string
 *           enum:
 *             - user
 *             - seller
 *             - admin
 *             - superAdmin
 *           example: user
 *         avatar:
 *           type: string
 *         boughtProducts:
 *           type: array
 *           items:
 *             type: string
 *         addressIds:
 *           type: array
 *           items:
 *             type: string
 *         cartId:
 *           type: string
 *           nullable: true
 *         ratedProducts:
 *           type: array
 *           items:
 *             type: string
 *         isActive:
 *           type: boolean
 *           example: true
 *         isPhoneVerified:
 *           type: boolean
 *           example: true
 *         lastLogin:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         lastSeen:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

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
