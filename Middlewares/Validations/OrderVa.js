
import { body, param, query } from "express-validator";

export const paymentOrderValidator = [
  body("addressId")
    .notEmpty()
    .withMessage("Address ID is required")
    .bail()
    .isMongoId()
    .withMessage("Invalid address ID"),

  body("discountCode")
    .optional()
    .isString()
    .withMessage("Discount code must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Discount code cannot be empty"),
];

export const updateOrderValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid order ID"),

  body("status")
    .notEmpty()
    .withMessage("Order status is required")
    .bail()
    .isIn(["processing", "shipped", "delivered", "cancelled"])
    .withMessage("Invalid order status"),
];

export const orderIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid order ID"),
];

export const orderQueryValidator = [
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

export const orderCallbackValidator = [
  query("orderId")
    .notEmpty()
    .withMessage("Order ID is required")
    .bail()
    .isMongoId()
    .withMessage("Invalid order ID"),

  query("Authority")
    .notEmpty()
    .withMessage("Payment authority is required")
    .bail()
    .isString()
    .withMessage("Invalid payment authority"),

  query("Status")
    .optional()
    .isString()
    .withMessage("Invalid payment status"),
];
