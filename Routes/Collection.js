
/**
 * @swagger
 * tags:
 *   name: Collections
 *   description: Collection management APIs
 *
 * components:
 *   schemas:
 *     Collection:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "675a12345678901234567890"
 *         title:
 *           type: string
 *           example: "Summer Collection"
 *         description:
 *           type: string
 *           example: "Our special summer products"
 *         image:
 *           type: string
 *           example: "summer-collection.jpg"
 *         products:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - "675a12345678901234567891"
 *             - "675a12345678901234567892"
 *         isActive:
 *           type: boolean
 *           example: true
 *         order:
 *           type: integer
 *           example: 1
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CreateCollection:
 *       type: object
 *       required:
 *         - title
 *       properties:
 *         title:
 *           type: string
 *           example: "Summer Collection"
 *         description:
 *           type: string
 *           example: "Our special summer products"
 *         image:
 *           type: string
 *           example: "summer-collection.jpg"
 *         products:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - "675a12345678901234567891"
 *             - "675a12345678901234567892"
 *         isActive:
 *           type: boolean
 *           example: true
 *         order:
 *           type: integer
 *           example: 1
 *
 *     UpdateCollection:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *           example: "Updated Summer Collection"
 *         description:
 *           type: string
 *           example: "Updated collection description"
 *         image:
 *           type: string
 *           example: "updated-summer.jpg"
 *         products:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - "675a12345678901234567891"
 *         isActive:
 *           type: boolean
 *           example: false
 *         order:
 *           type: integer
 *           example: 2
 *
 *     CollectionResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/Collection'
 *         message:
 *           type: string
 *           example: "Collection created successfully"
 *
 * /api/collections:
 *   get:
 *     summary: Get all collections
 *     description: Returns active collections for public users and all collections for admin and superAdmin roles.
 *     tags: [Collections]
 *     operationId: getAllCollections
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
 *         description: Number of collections per page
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
 *         description: Collections retrieved successfully
 *       400:
 *         description: Invalid query parameters
 *
 *   post:
 *     summary: Create a collection
 *     description: Creates a new collection. Requires admin authentication.
 *     tags: [Collections]
 *     operationId: createCollection
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCollection'
 *     responses:
 *       201:
 *         description: Collection created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CollectionResponse'
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *
 * /api/collections/{id}:
 *   get:
 *     summary: Get a collection by ID
 *     description: Returns a collection by its ID. Inactive collections are only accessible to admin and superAdmin roles.
 *     tags: [Collections]
 *     operationId: getCollectionById
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB collection ID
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
 *         description: Number of results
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
 *         description: Collection retrieved successfully
 *       400:
 *         description: Invalid collection ID or query parameters
 *       404:
 *         description: Collection not found
 *
 *   patch:
 *     summary: Update a collection
 *     description: Updates collection information. If the image filename changes, the previous image file is deleted. Requires admin authentication.
 *     tags: [Collections]
 *     operationId: updateCollection
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB collection ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateCollection'
 *     responses:
 *       200:
 *         description: Collection updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CollectionResponse'
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Collection not found
 *
 *   delete:
 *     summary: Delete a collection
 *     description: Deletes a collection and its associated image file. Requires admin authentication.
 *     tags: [Collections]
 *     operationId: deleteCollection
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB collection ID
 *     responses:
 *       200:
 *         description: Collection deleted successfully
 *       400:
 *         description: Invalid collection ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Collection not found
 */

import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/CollectionCn.js";
import {
  createCollectionValidator,
  updateCollectionValidator,
  collectionIdValidator,
  collectionQueryValidator,
} from "../Middlewares/Validations/CollectionVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const collectionRouter = express.Router();

collectionRouter.route("/")
  .post(
    isLogin,
    allowRoles("admin"),
    createCollectionValidator,
    exportValidation,
    create
  )
  .get(
    collectionQueryValidator,
    exportValidation,
    getAll
  );

collectionRouter.route("/:id")
  .get(
    collectionIdValidator,
    collectionQueryValidator,
    exportValidation,
    getOne
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateCollectionValidator,
    exportValidation,
    update
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    collectionIdValidator,
    exportValidation,
    remove
  );

export default collectionRouter;
