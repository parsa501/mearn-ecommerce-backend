
import { body, param, query } from "express-validator";

export const createDiscountValidator = [
  body("code")
    .trim()
    .notEmpty()
    .withMessage("Discount code is required"),

  body("discountType")
    .notEmpty()
    .withMessage("Discount type is required")
    .bail()
    .isIn(["percentage", "amount"])
    .withMessage("Invalid discount type"),

  body("value")
    .notEmpty()
    .withMessage("Discount value is required")
    .bail()
    .isFloat({ min: 0 })
    .withMessage("Discount value must be a non-negative number"),

  body("startTime")
    .notEmpty()
    .withMessage("Start time is required")
    .bail()
    .isISO8601()
    .withMessage("Invalid start time"),

  body("expireTime")
    .notEmpty()
    .withMessage("Expire time is required")
    .bail()
    .isISO8601()
    .withMessage("Invalid expire time"),

  body("minPrice")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Minimum price must be a non-negative number"),

  body("maxDiscount")
    .optional({ nullable: true })
    .isFloat({ min: 0 })
    .withMessage("Maximum discount must be a non-negative number"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const updateDiscountValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid discount ID"),

  body("code")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Discount code cannot be empty"),

  body("discountType")
    .optional()
    .isIn(["percentage", "amount"])
    .withMessage("Invalid discount type"),

  body("value")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Discount value must be a non-negative number"),

  body("startTime")
    .optional()
    .isISO8601()
    .withMessage("Invalid start time"),

  body("expireTime")
    .optional()
    .isISO8601()
    .withMessage("Invalid expire time"),

  body("minPrice")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Minimum price must be a non-negative number"),

  body("maxDiscount")
    .optional({ nullable: true })
    .isFloat({ min: 0 })
    .withMessage("Maximum discount must be a non-negative number"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
];

export const checkDiscountCodeValidator = [
  body("code")
    .trim()
    .notEmpty()
    .withMessage("Discount code is required"),

  body("totalPrice")
    .notEmpty()
    .withMessage("Total price is required")
    .bail()
    .isFloat({ min: 0 })
    .withMessage("Total price must be a non-negative number"),
];

export const discountIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid discount ID"),
];

export const discountQueryValidator = [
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
