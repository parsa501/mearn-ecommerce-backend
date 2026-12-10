
import { body, param, query } from "express-validator";

export const createCommentValidator = [
  body("productId")
    .notEmpty()
    .withMessage("Product ID is required")
    .bail()
    .isMongoId()
    .withMessage("Invalid product ID"),

  body("content")
    .trim()
    .notEmpty()
    .withMessage("Comment content is required"),

  body("rating")
    .optional()
    .isInt({ min: 0, max: 5 })
    .withMessage("Rating must be an integer between 0 and 5"),
];

export const commentIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid comment ID"),
];

export const productCommentIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid product ID"),
];

export const commentQueryValidator = [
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
