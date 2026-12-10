
import { body, param, query } from "express-validator";

export const createNotificationValidator = [
  body("userId")
    .notEmpty()
    .withMessage("User ID is required")
    .bail()
    .isMongoId()
    .withMessage("Invalid user ID"),

  body("title")
    .trim()
    .notEmpty()
    .withMessage("Notification title is required"),

  body("message")
    .notEmpty()
    .withMessage("Notification message is required"),

  body("type")
    .trim()
    .notEmpty()
    .withMessage("Notification type is required"),

  body("targetId")
    .optional({ nullable: true })
    .isMongoId()
    .withMessage("Invalid target ID"),

  body("targetType")
    .optional()
    .isIn(["Product", "Ticket", "SellerApplication", "Payment", "Order"])
    .withMessage("Invalid target type"),

  body("isRead")
    .optional()
    .isBoolean()
    .withMessage("isRead must be a boolean"),
];

export const updateNotificationValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid notification ID"),

  body("isRead")
    .optional()
    .isBoolean()
    .withMessage("isRead must be a boolean"),

  body("userId")
    .optional()
    .isMongoId()
    .withMessage("Invalid user ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Notification title cannot be empty"),

  body("message")
    .optional()
    .notEmpty()
    .withMessage("Notification message cannot be empty"),

  body("type")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Notification type cannot be empty"),

  body("targetId")
    .optional({ nullable: true })
    .isMongoId()
    .withMessage("Invalid target ID"),

  body("targetType")
    .optional()
    .isIn(["Product", "Ticket", "SellerApplication", "Payment", "Order"])
    .withMessage("Invalid target type"),
];

export const notificationIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid notification ID"),
];

export const notificationQueryValidator = [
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
