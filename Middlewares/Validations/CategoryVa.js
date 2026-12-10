
import { body, param, query } from "express-validator";

export const createCategoryValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Category title is required"),

  body("image")
    .optional()
    .isString()
    .withMessage("Image must be a string"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),

  body("parentId")
    .optional()
    .isMongoId()
    .withMessage("Invalid parent category ID"),
];

export const updateCategoryValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid category ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Category title cannot be empty"),

  body("image")
    .optional()
    .isString()
    .withMessage("Image must be a string"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),

  body("parentId")
    .optional()
    .isMongoId()
    .withMessage("Invalid parent category ID"),
];

export const categoryIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid category ID"),
];

export const categoryQueryValidator = [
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
