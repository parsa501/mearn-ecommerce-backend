
import { body, param, query } from "express-validator";

export const createWarrantyValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Warranty title is required"),

  body("companyName")
    .optional()
    .isString()
    .withMessage("Company name must be a string")
    .bail()
    .trim(),

  body("duration")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Duration must be a non-negative number"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const updateWarrantyValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid warranty ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Warranty title cannot be empty"),

  body("companyName")
    .optional()
    .isString()
    .withMessage("Company name must be a string")
    .bail()
    .trim(),

  body("duration")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Duration must be a non-negative number"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const warrantyIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid warranty ID"),
];

export const warrantyQueryValidator = [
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
