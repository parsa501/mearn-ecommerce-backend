
import {
  body,
  param,
  query,
  validationResult,
} from "express-validator";

import { HandleERROR } from "vanta-api";

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return next(new HandleERROR(errors.array()[0].msg, 400));
  }

  next();
};

const allowedFields = [
  "title",
  "recipientName",
  "phoneNumber",
  "province",
  "city",
  "address",
  "postalCode",
  "plaque",
  "unit",
  "location",
  "isDefault",
];

const validateAllowedFields = (req, res, next) => {
  const fields = Object.keys(req.body || {});

  const invalidFields = fields.filter(
    (field) => !allowedFields.includes(field),
  );

  if (invalidFields.length) {
    return next(
      new HandleERROR(
        `Invalid or unauthorized fields: ${invalidFields.join(", ")}`,
        400,
      ),
    );
  }

  next();
};

const validateBodyNotEmpty = (req, res, next) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return next(new HandleERROR("Request body cannot be empty", 400));
  }

  next();
};

const stringField = (field, message, maxLength, required = false) => {
  const validator = body(field);

  if (required) {
    validator
      .notEmpty()
      .withMessage(message)
      .bail();
  } else {
    validator.optional();
  }

  return validator
    .isString()
    .withMessage(`${field} must be a string`)
    .bail()
    .trim()
    .isLength({ max: maxLength })
    .withMessage(`${field} cannot exceed ${maxLength} characters`);
};

const addressFields = (required = false) => [
  stringField("title", "Title is required", 50),

  stringField(
    "recipientName",
    "Recipient name is required",
    100,
    required,
  ),

  body("phoneNumber")
    .if((value) => value !== undefined)
    .notEmpty()
    .withMessage("Phone number cannot be empty")
    .bail()
    .isString()
    .withMessage("Phone number must be a string")
    .bail()
    .matches(/^(?:\+98|0098|0)?9\d{9}$/)
    .withMessage("Invalid phone number"),

  stringField("province", "Province is required", 100, required),

  stringField("city", "City is required", 100, required),

  stringField("address", "Address is required", 500, required),

  body("postalCode")
    .if((value) => value !== undefined)
    .notEmpty()
    .withMessage("Postal code cannot be empty")
    .bail()
    .isString()
    .withMessage("Postal code must be a string")
    .bail()
    .matches(/^\d{10}$/)
    .withMessage("Postal code must contain exactly 10 digits"),

  stringField("plaque", "Plaque is required", 20),

  stringField("unit", "Unit is required", 20),

  body("location")
    .optional()
    .isObject()
    .withMessage("Location must be an object")
    .bail()
    .custom((location) => {
      if (
        location.type !== undefined &&
        location.type !== "Point"
      ) {
        throw new Error("Location type must be Point");
      }

      const coordinates = location.coordinates;

      if (
        !Array.isArray(coordinates) ||
        coordinates.length !== 2 ||
        !coordinates.every(
          (value) =>
            typeof value === "number" &&
            Number.isFinite(value),
        )
      ) {
        throw new Error(
          "Location must contain valid longitude and latitude",
        );
      }

      const [longitude, latitude] = coordinates;

      if (
        longitude < -180 ||
        longitude > 180 ||
        latitude < -90 ||
        latitude > 90
      ) {
        throw new Error("Invalid location coordinates");
      }

      return true;
    }),

  body("isDefault")
    .optional()
    .isBoolean()
    .withMessage("isDefault must be a boolean")
    .bail()
    .toBoolean(),
];

export const createAddressValidator = [
  validateAllowedFields,
  ...addressFields(true),
  validate,
];

export const updateAddressValidator = [
  validateBodyNotEmpty,
  validateAllowedFields,
  ...addressFields(false),
  validate,
];

export const addressIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid address ID"),
  validate,
];

export const addressQueryValidator = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),

  query("sort")
    .optional()
    .isString()
    .withMessage("Sort must be a string"),

  query("fields")
    .optional()
    .isString()
    .withMessage("Fields must be a string"),

  validate,
];
