
import { body, param, query } from "express-validator";

export const createTicketMessageValidator = [
  param("ticketId")
    .isMongoId()
    .withMessage("Invalid ticket ID"),

  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required"),
];

export const ticketMessageQueryValidator = [
  param("ticketId")
    .isMongoId()
    .withMessage("Invalid ticket ID"),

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
