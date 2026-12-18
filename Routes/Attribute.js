
/**
 * @swagger
 * tags:
 *   name: Attributes
 *   description: Product attribute management
 */

/**
 * @swagger
 * /api/attributes:
 *   get:
 *     summary: Get all attributes
 *     description: Retrieves all attributes with filtering, sorting, field selection, pagination and population.
 *     tags: [Attributes]
 *     operationId: getAllAttributes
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
 *         description: Attributes retrieved successfully
 *       400:
 *         description: Invalid query parameters
 *
 *   post:
 *     summary: Create an attribute
 *     description: Creates a new product attribute. Requires admin authentication.
 *     tags: [Attributes]
 *     operationId: createAttribute
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - type
 *             properties:
 *               title:
 *                 type: string
 *                 example: Color
 *               description:
 *                 type: string
 *                 example: Product color
 *               categories:
 *                 type: array
 *                 items:
 *                   type: string
 *                   pattern: '^[0-9a-fA-F]{24}$'
 *                 example:
 *                   - 65f123456789abcdef123456
 *               type:
 *                 type: string
 *                 enum:
 *                   - String
 *                   - Number
 *                   - Boolean
 *                 example: String
 *               unit:
 *                 type: string
 *                 example: cm
 *     responses:
 *       201:
 *         description: Attribute created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Attribute'
 *                 message:
 *                   type: string
 *                   example: Attribute created successfully
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Insufficient permissions
 *
 * /api/attributes/{id}:
 *   get:
 *     summary: Get an attribute by ID
 *     description: Retrieves an attribute by its MongoDB ID.
 *     tags: [Attributes]
 *     operationId: getAttributeById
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
 *         description: Attribute retrieved successfully
 *       400:
 *         description: Invalid attribute ID or query parameters
 *       404:
 *         description: Attribute not found
 *
 *   patch:
 *     summary: Update an attribute
 *     description: Updates an existing attribute. Only provided fields are modified. Requires admin authentication.
 *     tags: [Attributes]
 *     operationId: updateAttribute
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
 *             properties:
 *               title:
 *                 type: string
 *                 example: Product Color
 *               description:
 *                 type: string
 *                 example: Updated attribute description
 *               categories:
 *                 type: array
 *                 items:
 *                   type: string
 *                   pattern: '^[0-9a-fA-F]{24}$'
 *                 example:
 *                   - 65f123456789abcdef123456
 *               type:
 *                 type: string
 *                 enum:
 *                   - String
 *                   - Number
 *                   - Boolean
 *                 example: String
 *               unit:
 *                 type: string
 *                 example: cm
 *     responses:
 *       200:
 *         description: Attribute updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Attribute'
 *                 message:
 *                   type: string
 *                   example: Attribute updated successfully
 *       400:
 *         description: Invalid attribute ID or input data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Insufficient permissions
 *       404:
 *         description: Attribute not found
 *
 *   delete:
 *     summary: Delete an attribute
 *     description: Deletes an attribute only if it is not used by any product. Requires admin authentication.
 *     tags: [Attributes]
 *     operationId: deleteAttribute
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
 *         description: Attribute deleted successfully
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
 *                   example: Attribute deleted successfully
 *       400:
 *         description: Invalid ID or attribute is used by products
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Insufficient permissions
 *       404:
 *         description: Attribute not found
 *
 * components:
 *   schemas:
 *     Attribute:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 65f123456789abcdef123456
 *         title:
 *           type: string
 *           example: Color
 *         description:
 *           type: string
 *           example: Product color
 *         categories:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - 65f123456789abcdef123456
 *         type:
 *           type: string
 *           enum:
 *             - String
 *             - Number
 *             - Boolean
 *           example: String
 *         unit:
 *           type: string
 *           example: cm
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
} from "../Controllers/AttributeCn.js";
import {
  createAttributeValidator,
  updateAttributeValidator,
  attributeIdValidator,
  attributeQueryValidator,
} from "../Middlewares/Validations/AttributeVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const attributeRouter = express.Router();

attributeRouter
  .route("/")
  .post(
    isLogin,
    allowRoles("admin"),
    createAttributeValidator,
    exportValidation,
    create,
  )
  .get(attributeQueryValidator, exportValidation, getAll);

attributeRouter
  .route("/:id")
  .get(attributeIdValidator, attributeQueryValidator, exportValidation, getOne)
  .patch(
    isLogin,
    allowRoles("admin"),
    updateAttributeValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    attributeIdValidator,
    exportValidation,
    remove,
  );

export default attributeRouter;
