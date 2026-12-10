
import { body, param, query } from "express-validator";

export const updateShipmentValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid shipment ID"),

  body("status")
    .optional()
    .isIn(["pending", "preparing", "shipped", "delivered", "cancelled"])
    .withMessage("Invalid shipment status"),

  body("trackingCode")
    .optional()
    .isString()
    .withMessage("Tracking code must be a string"),

  body("carrier")
    .optional()
    .isString()
    .withMessage("Carrier must be a string"),

  body("estimatedDelivery")
    .optional({ checkFalsy: true })
    .isISO8601()
    .withMessage("Estimated delivery must be a valid date"),

  body("shippingMethod")
    .optional()
    .isString()
    .withMessage("Shipping method must be a string"),

  body("shippingCost")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Shipping cost must be a non-negative number"),
];

export const shipmentIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid shipment ID"),
];

export const shipmentQueryValidator = [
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
