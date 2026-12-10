
import { body, param, query } from "express-validator";

export const createProductListingValidator = [
  body("productId")
    .notEmpty()
    .withMessage("Product ID is required")
    .bail()
    .isMongoId()
    .withMessage("Invalid product ID"),

  body("productVariantId")
    .optional({ checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid product variant ID"),

  body("warrantyId")
    .optional({ checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid warranty ID"),

  body("price")
    .notEmpty()
    .withMessage("Product price is required")
    .bail()
    .isFloat({ min: 0 })
    .withMessage("Price must be a non-negative number"),

  body("quantity")
    .notEmpty()
    .withMessage("Product quantity is required")
    .bail()
    .isInt({ min: 0 })
    .withMessage("Quantity must be a non-negative integer"),
];

export const updateProductListingValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid product listing ID"),

  body("productId")
    .optional()
    .isMongoId()
    .withMessage("Invalid product ID"),

  body("productVariantId")
    .optional({ checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid product variant ID"),

  body("warrantyId")
    .optional({ checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid warranty ID"),

  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Price must be a non-negative number"),

  body("quantity")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Quantity must be a non-negative integer"),
];

export const productListingIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid product listing ID"),
];

export const productListingQueryValidator = [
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
