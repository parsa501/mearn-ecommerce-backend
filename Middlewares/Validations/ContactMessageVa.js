
import { body, param, query } from "express-validator";

export const createContactMessageValidator = [
  body("fullname")
    .trim()
    .notEmpty()
    .withMessage("Full name is required"),

  body("phoneNumber")
    .optional()
    .trim()
    .isMobilePhone("fa-IR")
    .withMessage("Invalid phone number"),

  body("email")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Invalid email address"),

  body("subject")
    .trim()
    .notEmpty()
    .withMessage("Subject is required"),

  body("message")
    .notEmpty()
    .withMessage("Message is required"),
];

export const updateContactMessageValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid contact message ID"),

  body("status")
    .optional()
    .isIn(["pending", "read", "answered", "closed"])
    .withMessage("Invalid contact message status"),

  body("adminNote")
    .optional()
    .isString()
    .withMessage("Admin note must be a string"),
];

export const contactMessageIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid contact message ID"),
];

export const contactMessageQueryValidator = [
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
