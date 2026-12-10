
import { body, param, query } from "express-validator";

export const updateSellerProfileValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid seller profile ID"),

  body("storeName")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Store name cannot be empty"),

  body("storeDescription")
    .optional()
    .isString()
    .withMessage("Store description must be a string"),

  body("storeLogo")
    .optional()
    .isString()
    .withMessage("Store logo must be a string"),

  body("storeBanner")
    .optional()
    .isString()
    .withMessage("Store banner must be a string"),

  body("nationalId")
    .optional()
    .isString()
    .withMessage("National ID must be a string"),

  body("businessAddress")
    .optional()
    .isString()
    .withMessage("Business address must be a string"),

  body("postalCode")
    .optional()
    .isString()
    .withMessage("Postal code must be a string"),

  body("bankAccount")
    .optional()
    .isObject()
    .withMessage("Bank account must be an object"),

  body("status")
    .optional()
    .isIn(["active", "suspended", "inactive"])
    .withMessage("Invalid seller status"),
];

export const sellerProfileIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid seller profile ID"),
];

export const sellerProfileQueryValidator = [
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
