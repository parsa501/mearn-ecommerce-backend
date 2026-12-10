
import { body, param, query } from "express-validator";

export const createServiceValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Service title is required"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("icon")
    .optional()
    .isString()
    .withMessage("Icon must be a string"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const updateServiceValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid service ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Service title cannot be empty"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("icon")
    .optional()
    .isString()
    .withMessage("Icon must be a string"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const serviceIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid service ID"),
];

export const serviceQueryValidator = [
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
