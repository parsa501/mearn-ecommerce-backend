
import { body, param, query } from "express-validator";

export const createVariantValidator = [
  body("attributeId")
    .notEmpty()
    .withMessage("Attribute ID is required")
    .bail()
    .isMongoId()
    .withMessage("Invalid attribute ID"),

  body("value")
    .trim()
    .notEmpty()
    .withMessage("Variant value is required"),
];

export const updateVariantValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid variant ID"),

  body("attributeId")
    .optional()
    .isMongoId()
    .withMessage("Invalid attribute ID"),

  body("value")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Variant value cannot be empty"),
];

export const variantIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid variant ID"),
];

export const variantQueryValidator = [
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
