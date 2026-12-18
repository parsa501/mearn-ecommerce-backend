
/**
 * @swagger
 * tags:
 *   name: Addresses
 *   description: User address management
 */

/**
 * @swagger
 * /api/addresses:
 *   post:
 *     summary: Create a new address
 *     description: Creates an address for the authenticated user and adds its ID to the user's addressIds.
 *     tags: [Addresses]
 *     operationId: createAddress
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - recipientName
 *               - province
 *               - city
 *               - address
 *               - postalCode
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 50
 *                 example: Home
 *               recipientName:
 *                 type: string
 *                 maxLength: 100
 *                 example: John Doe
 *               phoneNumber:
 *                 type: string
 *                 example: "09123456789"
 *               province:
 *                 type: string
 *                 maxLength: 100
 *                 example: Tehran
 *               city:
 *                 type: string
 *                 maxLength: 100
 *                 example: Tehran
 *               address:
 *                 type: string
 *                 maxLength: 500
 *                 example: Valiasr Street, Example Alley
 *               postalCode:
 *                 type: string
 *                 pattern: '^\d{10}$'
 *                 example: "1234567890"
 *               plaque:
 *                 type: string
 *                 maxLength: 20
 *                 example: "12"
 *               unit:
 *                 type: string
 *                 maxLength: 20
 *                 example: "3"
 *               location:
 *                 type: object
 *                 properties:
 *                   type:
 *                     type: string
 *                     enum: [Point]
 *                     example: Point
 *                   coordinates:
 *                     type: array
 *                     minItems: 2
 *                     maxItems: 2
 *                     items:
 *                       type: number
 *                     example: [51.3890, 35.6892]
 *               isDefault:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Address created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Address'
 *                 message:
 *                   type: string
 *                   example: Address created successfully
 *       400:
 *         description: Invalid input data or missing required fields
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User role is not authorized
 *       404:
 *         description: User not found
 *
 *   get:
 *     summary: Get all addresses
 *     description: Returns addresses belonging to the authenticated user with filtering, sorting, field selection, pagination and population.
 *     tags: [Addresses]
 *     operationId: getAllAddresses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *         description: Number of results per page
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: Sorting criteria
 *       - in: query
 *         name: fields
 *         schema:
 *           type: string
 *         description: Fields to include in the response
 *     responses:
 *       200:
 *         description: Addresses retrieved successfully
 *       400:
 *         description: Invalid query parameters
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User role is not authorized
 *
 * /api/addresses/{id}:
 *   get:
 *     summary: Get an address by ID
 *     description: Retrieves an address belonging to the authenticated user.
 *     tags: [Addresses]
 *     operationId: getAddressById
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *         example: 65f123456789abcdef123456
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *       - in: query
 *         name: fields
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Address retrieved successfully
 *       400:
 *         description: Invalid address ID or query parameters
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User role is not authorized
 *       404:
 *         description: Address not found
 *
 *   patch:
 *     summary: Update an address
 *     description: Updates an address belonging to the authenticated user. Only provided fields are updated.
 *     tags: [Addresses]
 *     operationId: updateAddress
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *         example: 65f123456789abcdef123456
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 50
 *               recipientName:
 *                 type: string
 *                 maxLength: 100
 *               phoneNumber:
 *                 type: string
 *                 example: "09123456789"
 *               province:
 *                 type: string
 *                 maxLength: 100
 *               city:
 *                 type: string
 *                 maxLength: 100
 *               address:
 *                 type: string
 *                 maxLength: 500
 *               postalCode:
 *                 type: string
 *                 pattern: '^\d{10}$'
 *               plaque:
 *                 type: string
 *                 maxLength: 20
 *               unit:
 *                 type: string
 *                 maxLength: 20
 *               location:
 *                 type: object
 *                 properties:
 *                   type:
 *                     type: string
 *                     enum: [Point]
 *                   coordinates:
 *                     type: array
 *                     minItems: 2
 *                     maxItems: 2
 *                     items:
 *                       type: number
 *                     example: [51.3890, 35.6892]
 *               isDefault:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Address updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Address'
 *                 message:
 *                   type: string
 *                   example: Address updated successfully
 *       400:
 *         description: Invalid ID, empty body or invalid input data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User role is not authorized
 *       404:
 *         description: Address not found
 *
 *   delete:
 *     summary: Delete an address
 *     description: Deletes an address belonging to the authenticated user and removes its ID from the user's addressIds.
 *     tags: [Addresses]
 *     operationId: deleteAddress
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *         example: 65f123456789abcdef123456
 *     responses:
 *       200:
 *         description: Address deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Address deleted successfully
 *       400:
 *         description: Invalid address ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User role is not authorized or address ownership is not valid
 *       404:
 *         description: Address not found
 *
 * components:
 *   schemas:
 *     Address:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 65f123456789abcdef123456
 *         userId:
 *           type: string
 *           example: 65f123456789abcdef654321
 *         title:
 *           type: string
 *           example: Home
 *         recipientName:
 *           type: string
 *           example: John Doe
 *         phoneNumber:
 *           type: string
 *           example: "09123456789"
 *         province:
 *           type: string
 *           example: Tehran
 *         city:
 *           type: string
 *           example: Tehran
 *         address:
 *           type: string
 *           example: Valiasr Street, Example Alley
 *         postalCode:
 *           type: string
 *           example: "1234567890"
 *         plaque:
 *           type: string
 *           example: "12"
 *         unit:
 *           type: string
 *           example: "3"
 *         location:
 *           type: object
 *           properties:
 *             type:
 *               type: string
 *               enum: [Point]
 *             coordinates:
 *               type: array
 *               items:
 *                 type: number
 *               example: [51.3890, 35.6892]
 *         isDefault:
 *           type: boolean
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */


import express from "express";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/AddressCn.js";

import {
  createAddressValidator,
  updateAddressValidator,
  addressIdValidator,
  addressQueryValidator,
} from "../Middlewares/Validations/AddressVa.js";

import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const addressRouter = express.Router();

addressRouter
  .route("/")
  .post(
    isLogin,
    allowRoles("user", "seller"),
    createAddressValidator,
    exportValidation,
    create,
  )
  .get(
    isLogin,
    allowRoles("user", "seller"),
    addressQueryValidator,
    exportValidation,
    getAll,
  );

addressRouter
  .route("/:id")
  .get(
    isLogin,
    allowRoles("user", "seller"),
    addressIdValidator,
    addressQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("user", "seller"),
    addressIdValidator,
    updateAddressValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("user", "seller"),
    addressIdValidator,
    exportValidation,
    remove,
  );

export default addressRouter;
