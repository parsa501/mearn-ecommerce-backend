
/**
 * @swagger
 * tags:
 *   name: CompareList
 *   description: User product comparison list management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CompareList:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "65f1a2b3c4d5e6f7a8b9c0d1"
 *         userId:
 *           type: string
 *           example: "65f1a2b3c4d5e6f7a8b9c0d2"
 *         productIds:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - "65f1a2b3c4d5e6f7a8b9c0d3"
 *             - "65f1a2b3c4d5e6f7a8b9c0d4"
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CompareListResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/CompareList'
 *
 *     CompareProductRequest:
 *       type: object
 *       required:
 *         - productId
 *       properties:
 *         productId:
 *           type: string
 *           example: "65f1a2b3c4d5e6f7a8b9c0d3"
 */

/**
 * @swagger
 * /api/compare-list:
 *   get:
 *     summary: Get user's compare list
 *     description: Retrieve the authenticated user's compare list with populated product details. If no compare list exists, an empty productIds array is returned.
 *     tags: [CompareList]
 *     operationId: getCompareList
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Compare list retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CompareListResponse'
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *
 *   post:
 *     summary: Add product to compare list
 *     description: Add a product to the authenticated user's compare list. Duplicate products are not added.
 *     tags: [CompareList]
 *     operationId: addProductToCompareList
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CompareProductRequest'
 *     responses:
 *       200:
 *         description: Product added to compare list successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CompareListResponse'
 *       400:
 *         description: Product ID is required or invalid
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *       404:
 *         description: Product not found
 *
 *   delete:
 *     summary: Remove product from compare list
 *     description: Remove a product from the authenticated user's compare list using its product ID.
 *     tags: [CompareList]
 *     operationId: removeProductFromCompareList
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CompareProductRequest'
 *     responses:
 *       200:
 *         description: Product removed from compare list successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CompareListResponse'
 *       400:
 *         description: Product ID is required or invalid
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *       404:
 *         description: Compare list not found
 */

/**
 * @swagger
 * /api/compare-list/clear:
 *   delete:
 *     summary: Clear compare list
 *     description: Remove all products from the authenticated user's compare list.
 *     tags: [CompareList]
 *     operationId: clearCompareList
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Compare list cleared successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CompareListResponse'
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *       404:
 *         description: Compare list not found
 */

import { Router } from "express";
import {
  getOne,
  addProduct,
  removeProduct,
  clear,
} from "../Controllers/CompareListCn.js";
import {
  addCompareProductValidator,
  removeCompareProductValidator,
} from "../Middlewares/Validations/CompareListVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const compareListRouter = Router();

compareListRouter.route("/")
  .get(
    isLogin,
    allowRoles("user", "seller"),
    getOne
  )
  .post(
    isLogin,
    allowRoles("user", "seller"),
    addCompareProductValidator,
    exportValidation,
    addProduct
  )
  .delete(
    isLogin,
    allowRoles("user", "seller"),
    removeCompareProductValidator,
    exportValidation,
    removeProduct
  );

compareListRouter.route("/clear")
  .delete(
    isLogin,
    allowRoles("user", "seller"),
    clear
  );

export default compareListRouter;
