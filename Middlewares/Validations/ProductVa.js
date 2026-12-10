
import { body, param, query } from "express-validator";

export const createProductValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Product title is required"),

  body("slug")
    .trim()
    .notEmpty()
    .withMessage("Product slug is required"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("summary")
    .optional()
    .isString()
    .withMessage("Summary must be a string"),

  body("images")
    .optional()
    .isArray()
    .withMessage("Images must be an array"),

  body("images.*")
    .optional()
    .isString()
    .withMessage("Each image must be a string"),

  body("categoryId")
    .optional()
    .isMongoId()
    .withMessage("Invalid category ID"),

  body("brandId")
    .optional()
    .isMongoId()
    .withMessage("Invalid brand ID"),

  body("attributeValues")
    .optional()
    .isArray()
    .withMessage("Attribute values must be an array"),

  body("attributeValues.*.attributeId")
    .optional()
    .isMongoId()
    .withMessage("Invalid attribute ID"),

  body("productVariantIds")
    .optional()
    .isArray()
    .withMessage("Product variant IDs must be an array"),

  body("productVariantIds.*")
    .optional()
    .isMongoId()
    .withMessage("Invalid product variant ID"),

  body("defaultProductVariantId")
    .optional()
    .isMongoId()
    .withMessage("Invalid default product variant ID"),
];

export const updateProductValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid product ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Product title cannot be empty"),

  body("slug")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Product slug cannot be empty"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),

  body("summary")
    .optional()
    .isString()
    .withMessage("Summary must be a string"),

  body("images")
    .optional()
    .isArray()
    .withMessage("Images must be an array"),

  body("images.*")
    .optional()
    .isString()
    .withMessage("Each image must be a string"),

  body("categoryId")
    .optional()
    .isMongoId()
    .withMessage("Invalid category ID"),

  body("brandId")
    .optional()
    .isMongoId()
    .withMessage("Invalid brand ID"),

  body("attributeValues")
    .optional()
    .isArray()
    .withMessage("Attribute values must be an array"),

  body("attributeValues.*.attributeId")
    .optional()
    .isMongoId()
    .withMessage("Invalid attribute ID"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const productIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid product ID"),
];

export const productQueryValidator = [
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
