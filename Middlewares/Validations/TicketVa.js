
import { body, param, query } from "express-validator";

export const createTicketValidator = [
  body("subject")
    .trim()
    .notEmpty()
    .withMessage("Ticket subject is required"),

  body("category")
    .trim()
    .notEmpty()
    .withMessage("Ticket category is required"),

  body("orderId")
    .optional({ checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid order ID"),
];

export const updateTicketValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid ticket ID"),

  body("status")
    .optional()
    .isIn(["open", "inProgress", "answered", "closed"])
    .withMessage("Invalid ticket status"),

  body("priority")
    .optional()
    .isIn(["low", "medium", "high"])
    .withMessage("Invalid ticket priority"),
];

export const ticketIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid ticket ID"),
];

export const ticketQueryValidator = [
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
