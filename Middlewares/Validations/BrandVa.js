
import { body, param, query } from "express-validator";

export const createBrandValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Brand title is required"),

  body("logo")
    .optional()
    .isString()
    .withMessage("Logo must be a string"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const updateBrandValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid brand ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Brand title cannot be empty"),

  body("logo")
    .optional()
    .isString()
    .withMessage("Logo must be a string"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const brandIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid brand ID"),
];

export const brandQueryValidator = [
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
