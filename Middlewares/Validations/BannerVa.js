
import { body, param, query } from "express-validator";

export const createBannerValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Banner title is required"),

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

export const updateBannerValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid banner ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Banner title cannot be empty"),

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

export const bannerIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid banner ID"),
];

export const bannerQueryValidator = [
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
