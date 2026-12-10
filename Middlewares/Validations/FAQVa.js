
import { body, param, query } from "express-validator";

export const createFAQValidator = [
  body("question")
    .trim()
    .notEmpty()
    .withMessage("Question is required"),

  body("answer")
    .notEmpty()
    .withMessage("Answer is required"),

  body("category")
    .optional()
    .isString()
    .withMessage("Category must be a string")
    .bail()
    .trim(),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const updateFAQValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid FAQ ID"),

  body("question")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Question cannot be empty"),

  body("answer")
    .optional()
    .notEmpty()
    .withMessage("Answer cannot be empty"),

  body("category")
    .optional()
    .isString()
    .withMessage("Category must be a string")
    .bail()
    .trim(),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const faqIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid FAQ ID"),
];

export const faqQueryValidator = [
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
