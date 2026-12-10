
import { body, param, query } from "express-validator";

export const createAdvertisementValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Advertisement title is required")
    .isLength({ max: 150 })
    .withMessage("Advertisement title cannot exceed 150 characters"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("link")
    .optional()
    .isString()
    .withMessage("Link must be a string"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const updateAdvertisementValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid advertisement ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Advertisement title cannot be empty")
    .isLength({ max: 150 })
    .withMessage("Advertisement title cannot exceed 150 characters"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("link")
    .optional()
    .isString()
    .withMessage("Link must be a string"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const advertisementIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid advertisement ID"),
];

export const advertisementQueryValidator = [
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
