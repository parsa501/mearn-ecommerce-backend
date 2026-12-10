
import { body, param, query } from "express-validator";

export const createAttributeValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Attribute title is required"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("categories")
    .optional()
    .isArray()
    .withMessage("Categories must be an array"),

  body("categories.*")
    .optional()
    .isMongoId()
    .withMessage("Invalid category ID"),

  body("type")
    .notEmpty()
    .withMessage("Attribute type is required")
    .isIn(["String", "Number", "Boolean"])
    .withMessage("Invalid attribute type"),

  body("unit")
    .optional()
    .isString()
    .withMessage("Unit must be a string"),
];

export const updateAttributeValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid attribute ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Attribute title cannot be empty"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("categories")
    .optional()
    .isArray()
    .withMessage("Categories must be an array"),

  body("categories.*")
    .optional()
    .isMongoId()
    .withMessage("Invalid category ID"),

  body("type")
    .optional()
    .isIn(["String", "Number", "Boolean"])
    .withMessage("Invalid attribute type"),

  body("unit")
    .optional()
    .isString()
    .withMessage("Unit must be a string"),
];

export const attributeIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid attribute ID"),
];

export const attributeQueryValidator = [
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
