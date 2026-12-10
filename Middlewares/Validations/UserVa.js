
import { body, param, query } from "express-validator";

export const updateUserValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid user ID"),

  body("fullname")
    .optional()
    .isString()
    .withMessage("Fullname must be a string")
    .bail()
    .trim(),

  body("password")
    .optional()
    .matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/)
    .withMessage(
      "Password must contain at least 8 characters, including uppercase, lowercase and a number",
    ),

  body("role")
    .optional()
    .isIn(["user", "seller", "admin", "superAdmin"])
    .withMessage("Invalid user role"),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean"),

  body("avatar")
    .optional()
    .isString()
    .withMessage("Avatar must be a string"),
];

export const userIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid user ID"),
];

export const userQueryValidator = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),

  query("limit")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Limit must be a positive integer"),

  query("sort")
    .optional()
    .isString()
    .withMessage("Sort must be a string"),

  query("fields")
    .optional()
    .isString()
    .withMessage("Fields must be a string"),
];
