
import { body, param, query } from "express-validator";

export const createSellerApplicationValidator = [
  body("sellerType")
    .notEmpty()
    .withMessage("Seller type is required")
    .bail()
    .isIn(["individual", "legal"])
    .withMessage("Invalid seller type"),

  body("storeName")
    .trim()
    .notEmpty()
    .withMessage("Store name is required"),

  body("ownerName")
    .trim()
    .notEmpty()
    .withMessage("Owner name is required"),

  body("phoneNumber")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required")
    .bail()
    .matches(/^(?:\+98|0)?9\d{9}$/)
    .withMessage("Invalid phone number format"),

  body("email")
    .optional()
    .isEmail()
    .withMessage("Invalid email address"),

  body("storeAddress")
    .trim()
    .notEmpty()
    .withMessage("Store address is required"),

  body("postalCode")
    .trim()
    .notEmpty()
    .withMessage("Postal code is required"),

  body("warehouseAddress")
    .optional()
    .isString()
    .withMessage("Warehouse address must be a string"),

  body("storeDescription")
    .optional()
    .isString()
    .withMessage("Store description must be a string"),

  body("documents")
    .optional()
    .isArray()
    .withMessage("Documents must be an array"),

  body("documents.*")
    .optional()
    .isString()
    .withMessage("Each document must be a string"),
];

export const updateSellerApplicationValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid application ID"),

  body("sellerType")
    .optional()
    .isIn(["individual", "legal"])
    .withMessage("Invalid seller type"),

  body("storeName")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Store name cannot be empty"),

  body("ownerName")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Owner name cannot be empty"),

  body("phoneNumber")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Phone number cannot be empty")
    .bail()
    .matches(/^(?:\+98|0)?9\d{9}$/)
    .withMessage("Invalid phone number format"),

  body("email")
    .optional()
    .isEmail()
    .withMessage("Invalid email address"),

  body("storeAddress")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Store address cannot be empty"),

  body("postalCode")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Postal code cannot be empty"),

  body("warehouseAddress")
    .optional()
    .isString()
    .withMessage("Warehouse address must be a string"),

  body("storeDescription")
    .optional()
    .isString()
    .withMessage("Store description must be a string"),

  body("documents")
    .optional()
    .isArray()
    .withMessage("Documents must be an array"),

  body("documents.*")
    .optional()
    .isString()
    .withMessage("Each document must be a string"),
];

export const reviewSellerApplicationValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid application ID"),

  body("action")
    .notEmpty()
    .withMessage("Action is required")
    .bail()
    .isIn(["approve", "reject", "revision"])
    .withMessage("Invalid action"),

  body("adminNote")
    .optional()
    .isString()
    .withMessage("Admin note must be a string"),

  body("revisionNote")
    .if(body("action").equals("revision"))
    .trim()
    .notEmpty()
    .withMessage("Revision note is required"),
];

export const sellerApplicationIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid application ID"),
];

export const sellerApplicationQueryValidator = [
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
