import { body, param, query } from "express-validator";

export const createCollectionValidator = [
  body("title").trim().notEmpty().withMessage("Collection title is required"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("image").optional().isString().withMessage("Image must be a string"),

  body("products")
    .optional()
    .isArray()
    .withMessage("Products must be an array"),

  body("products.*").optional().isMongoId().withMessage("Invalid product ID"),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean"),

  body("order").optional().isInt().withMessage("Order must be an integer"),
];

export const updateCollectionValidator = [
  param("id").isMongoId().withMessage("Invalid collection ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Collection title cannot be empty"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("image").optional().isString().withMessage("Image must be a string"),

  body("products")
    .optional()
    .isArray()
    .withMessage("Products must be an array"),

  body("products.*").optional().isMongoId().withMessage("Invalid product ID"),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean"),

  body("order").optional().isInt().withMessage("Order must be an integer"),
];

export const collectionIdValidator = [
  param("id").isMongoId().withMessage("Invalid collection ID"),
];

export const collectionQueryValidator = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),

  query("limit")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Limit must be a positive integer"),

  query("sort").optional().isString().withMessage("Sort must be a string"),

  query("fields").optional().isString().withMessage("Fields must be a string"),
];
