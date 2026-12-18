
/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Category management APIs
 *
 * components:
 *   schemas:
 *     Category:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "675a12345678901234567890"
 *         title:
 *           type: string
 *           example: "Electronics"
 *         image:
 *           type: string
 *           example: "electronics.jpg"
 *         isPublished:
 *           type: boolean
 *           example: true
 *         parentId:
 *           type: string
 *           nullable: true
 *           example: "675a12345678901234567891"
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CreateCategory:
 *       type: object
 *       required:
 *         - title
 *       properties:
 *         title:
 *           type: string
 *           example: "Electronics"
 *         image:
 *           type: string
 *           example: "electronics.jpg"
 *         isPublished:
 *           type: boolean
 *           example: false
 *         parentId:
 *           type: string
 *           example: "675a12345678901234567891"
 *
 *     UpdateCategory:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *           example: "Digital Electronics"
 *         image:
 *           type: string
 *           example: "digital-electronics.jpg"
 *         isPublished:
 *           type: boolean
 *           example: true
 *         parentId:
 *           type: string
 *           example: "675a12345678901234567891"
 *
 *     CategoryResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/Category'
 *         message:
 *           type: string
 *           example: "Category created successfully"
 *
 * /api/categories:
 *   get:
 *     summary: Get all categories
 *     description: Returns published categories for public users and all categories for admin and superAdmin roles.
 *     tags: [Categories]
 *     operationId: getAllCategories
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
 *         description: Number of categories per page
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
 *         description: Categories retrieved successfully
 *       400:
 *         description: Invalid query parameters
 *
 *   post:
 *     summary: Create a category
 *     description: Creates a new category. If parentId is provided, the parent category must exist. Requires admin authentication.
 *     tags: [Categories]
 *     operationId: createCategory
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCategory'
 *     responses:
 *       201:
 *         description: Category created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CategoryResponse'
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Parent category not found
 *
 * /api/categories/{id}:
 *   get:
 *     summary: Get a category by ID
 *     description: Returns a category by its ID. Unpublished categories are only accessible to admin and superAdmin roles.
 *     tags: [Categories]
 *     operationId: getCategoryById
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB category ID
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
 *         description: Category retrieved successfully
 *       400:
 *         description: Invalid category ID or query parameters
 *       404:
 *         description: Category not found
 *
 *   patch:
 *     summary: Update a category
 *     description: Updates category information. A parent category must exist, and a category cannot be its own parent. The previous image file is deleted when the image filename changes. Requires admin authentication.
 *     tags: [Categories]
 *     operationId: updateCategory
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB category ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateCategory'
 *     responses:
 *       200:
 *         description: Category updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CategoryResponse'
 *       400:
 *         description: Invalid input data or category cannot be its own parent
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Category or parent category not found
 *
 *   delete:
 *     summary: Delete a category
 *     description: Deletes a category and its image file only if it has no child categories, assigned products, or attributes using it. Requires admin authentication.
 *     tags: [Categories]
 *     operationId: deleteCategory
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB category ID
 *     responses:
 *       200:
 *         description: Category deleted successfully
 *       400:
 *         description: Category has child categories, assigned products, or is used by attributes
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Category not found
 */

import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/CategoryCn.js";
import {
  createCategoryValidator,
  updateCategoryValidator,
  categoryIdValidator,
  categoryQueryValidator,
} from "../Middlewares/Validations/CategoryVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const categoryRouter = express.Router();

categoryRouter
  .route("/")
  .post(
    isLogin,
    allowRoles("admin"),
    createCategoryValidator,
    exportValidation,
    create,
  )
  .get(categoryQueryValidator, exportValidation, getAll);

categoryRouter
  .route("/:id")
  .get(
    categoryIdValidator,
    categoryQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateCategoryValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    categoryIdValidator,
    exportValidation,
    remove,
  );

export default categoryRouter;
