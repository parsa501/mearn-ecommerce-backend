
import { body, param, query } from "express-validator";

export const createProductVariantValidator = [
  body("productId")
    .notEmpty()
    .withMessage("Product ID is required")
    .bail()
    .isMongoId()
    .withMessage("Invalid product ID"),

  body("variants")
    .optional()
    .isArray()
    .withMessage("Variants must be an array"),

  body("variants.*")
    .optional()
    .isMongoId()
    .withMessage("Each variant ID must be a valid MongoDB ID"),
];

export const updateProductVariantValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid product variant ID"),

  body("variants")
    .optional()
    .isArray()
    .withMessage("Variants must be an array"),

  body("variants.*")
    .optional()
    .isMongoId()
    .withMessage("Each variant ID must be a valid MongoDB ID"),
];

export const productVariantIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid product variant ID"),
];

export const productVariantQueryValidator = [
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
