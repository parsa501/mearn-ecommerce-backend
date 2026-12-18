
/**
 * @swagger
 * tags:
 *   name: Advertisements
 *   description: Advertisement management
 */

/**
 * @swagger
 * /api/advertisements:
 *   get:
 *     summary: Get all advertisements
 *     description: |
 *       Returns a paginated list of advertisements.
 *       Public users can only see published advertisements.
 *       Admin and superAdmin can also see unpublished advertisements.
 *     tags: [Advertisements]
 *     operationId: getAllAdvertisements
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
 *         description: Advertisements retrieved successfully
 *       400:
 *         description: Invalid query parameters
 *
 *   post:
 *     summary: Create an advertisement
 *     description: Creates a new advertisement. Requires an image file and admin authentication.
 *     tags: [Advertisements]
 *     operationId: createAdvertisement
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - image
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 150
 *                 example: Summer Sale
 *               description:
 *                 type: string
 *                 example: Special discounts for summer
 *               image:
 *                 type: string
 *                 format: binary
 *               link:
 *                 type: string
 *                 example: https://example.com/products
 *               isPublished:
 *                 type: boolean
 *                 default: false
 *     responses:
 *       201:
 *         description: Advertisement created successfully
 *       400:
 *         description: Invalid input data or missing required image
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Insufficient permissions
 *
 * /api/advertisements/{id}:
 *   get:
 *     summary: Get an advertisement by ID
 *     description: |
 *       Retrieves an advertisement by its MongoDB ID.
 *       Unpublished advertisements are not visible to public users.
 *     tags: [Advertisements]
 *     operationId: getAdvertisementById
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
 *         description: Advertisement retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Advertisement'
 *       400:
 *         description: Invalid advertisement ID
 *       404:
 *         description: Advertisement not found
 *
 *   patch:
 *     summary: Update an advertisement
 *     description: Updates advertisement information. A new image can optionally replace the previous image.
 *     tags: [Advertisements]
 *     operationId: updateAdvertisement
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
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 150
 *                 example: Updated Summer Sale
 *               description:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *               link:
 *                 type: string
 *               isPublished:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Advertisement updated successfully
 *       400:
 *         description: Invalid ID or input data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Insufficient permissions
 *       404:
 *         description: Advertisement not found
 *
 *   delete:
 *     summary: Delete an advertisement
 *     description: Deletes an advertisement and its associated image file.
 *     tags: [Advertisements]
 *     operationId: deleteAdvertisement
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
 *       204:
 *         description: Advertisement deleted successfully
 *       400:
 *         description: Invalid advertisement ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Insufficient permissions
 *       404:
 *         description: Advertisement not found
 *
 * components:
 *   schemas:
 *     Advertisement:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 65f123456789abcdef123456
 *         title:
 *           type: string
 *           example: Summer Sale
 *         description:
 *           type: string
 *           example: Special discounts for summer
 *         image:
 *           type: string
 *           example: advertisement-123.jpg
 *         link:
 *           type: string
 *           example: https://example.com/products
 *         isPublished:
 *           type: boolean
 *           example: true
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
} from "../Controllers/AdvertisementCn.js";

import {
  createAdvertisementValidator,
  updateAdvertisementValidator,
  advertisementIdValidator,
  advertisementQueryValidator,
} from "../Middlewares/Validations/AdvertisementVa.js";

import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const advertisementRouter = express.Router();

advertisementRouter
  .route("/")
  .get(advertisementQueryValidator, exportValidation, getAll)
  .post(
    isLogin,
    allowRoles("admin"),
    createAdvertisementValidator,
    exportValidation,
    create,
  );

advertisementRouter
  .route("/:id")
  .get(advertisementIdValidator, exportValidation, getOne)
  .patch(
    isLogin,
    allowRoles("admin"),
    updateAdvertisementValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    advertisementIdValidator,
    exportValidation,
    remove,
  );

export default advertisementRouter;
