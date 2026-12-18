
/**
 * @swagger
 * tags:
 *   name: Brands
 *   description: Brand management APIs
 *
 * components:
 *   schemas:
 *     Brand:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "675a12345678901234567890"
 *         title:
 *           type: string
 *           example: "Apple"
 *         logo:
 *           type: string
 *           example: "apple-logo.png"
 *         description:
 *           type: string
 *           example: "Apple technology brand"
 *         isPublished:
 *           type: boolean
 *           example: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CreateBrand:
 *       type: object
 *       required:
 *         - title
 *       properties:
 *         title:
 *           type: string
 *           example: "Apple"
 *         logo:
 *           type: string
 *           example: "apple-logo.png"
 *         description:
 *           type: string
 *           example: "Apple technology brand"
 *         isPublished:
 *           type: boolean
 *           example: false
 *
 *     UpdateBrand:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *           example: "Apple Inc."
 *         logo:
 *           type: string
 *           example: "apple-new-logo.png"
 *         description:
 *           type: string
 *           example: "Updated brand description"
 *         isPublished:
 *           type: boolean
 *           example: true
 *
 *     BrandResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/Brand'
 *         message:
 *           type: string
 *           example: "Brand created successfully"
 *
 * /api/brands:
 *   get:
 *     summary: Get all brands
 *     description: Returns published brands for public users and all brands for admin and superAdmin roles.
 *     tags: [Brands]
 *     operationId: getAllBrands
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
 *         description: Number of brands per page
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
 *         description: Brands retrieved successfully
 *       400:
 *         description: Invalid query parameters
 *
 *   post:
 *     summary: Create a brand
 *     description: Creates a new brand. Requires admin authentication.
 *     tags: [Brands]
 *     operationId: createBrand
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateBrand'
 *     responses:
 *       201:
 *         description: Brand created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BrandResponse'
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *
 * /api/brands/{id}:
 *   get:
 *     summary: Get a brand by ID
 *     description: Returns a brand by its ID. Unpublished brands are only accessible to admin and superAdmin roles.
 *     tags: [Brands]
 *     operationId: getBrandById
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB brand ID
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
 *         description: Brand retrieved successfully
 *       400:
 *         description: Invalid brand ID or query parameters
 *       404:
 *         description: Brand not found
 *
 *   patch:
 *     summary: Update a brand
 *     description: Updates brand information. If the logo filename changes, the previous logo file is deleted. Requires admin authentication.
 *     tags: [Brands]
 *     operationId: updateBrand
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB brand ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateBrand'
 *     responses:
 *       200:
 *         description: Brand updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BrandResponse'
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Brand not found
 *
 *   delete:
 *     summary: Delete a brand
 *     description: Deletes a brand and its logo file if no products are assigned to it. Requires admin authentication.
 *     tags: [Brands]
 *     operationId: deleteBrand
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB brand ID
 *     responses:
 *       200:
 *         description: Brand deleted successfully
 *       400:
 *         description: Invalid brand ID or brand has assigned products
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Brand not found
 */

import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/BrandCn.js";
import {
  createBrandValidator,
  updateBrandValidator,
  brandIdValidator,
  brandQueryValidator,
} from "../Middlewares/Validations/BrandVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const brandRouter = express.Router();

brandRouter
  .route("/")
  .post(
    isLogin,
    allowRoles("admin"),
    createBrandValidator,
    exportValidation,
    create,
  )
  .get(brandQueryValidator, exportValidation, getAll);

brandRouter
  .route("/:id")
  .get(
    brandIdValidator,
    brandQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateBrandValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    brandIdValidator,
    exportValidation,
    remove,
  );

export default brandRouter;
