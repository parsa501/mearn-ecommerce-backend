
import { body, param, query } from "express-validator";

export const createStoryValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Story title is required"),

  body("mediaType")
    .notEmpty()
    .withMessage("Media type is required")
    .bail()
    .isIn(["image", "video"])
    .withMessage("Media type must be image or video"),

  body("link")
    .optional()
    .isString()
    .withMessage("Link must be a string"),
];

export const updateStoryValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid story ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Story title cannot be empty"),

  body("mediaType")
    .optional()
    .isIn(["image", "video"])
    .withMessage("Media type must be image or video"),

  body("link")
    .optional()
    .isString()
    .withMessage("Link must be a string"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const storyIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid story ID"),
];

export const storyQueryValidator = [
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
