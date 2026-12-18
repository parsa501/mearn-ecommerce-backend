
/**
 * @swagger
 * tags:
 *   name: Comments
 *   description: Product comments and ratings management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Comment:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "65f1a2b3c4d5e6f7a8b9c0d1"
 *         userId:
 *           type: string
 *           example: "65f1a2b3c4d5e6f7a8b9c0d2"
 *         productId:
 *           type: string
 *           example: "65f1a2b3c4d5e6f7a8b9c0d3"
 *         content:
 *           type: string
 *           example: "This product has excellent quality."
 *         rating:
 *           type: integer
 *           minimum: 0
 *           maximum: 5
 *           default: 0
 *           example: 5
 *         isPublished:
 *           type: boolean
 *           default: false
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CreateComment:
 *       type: object
 *       required:
 *         - productId
 *         - content
 *       properties:
 *         productId:
 *           type: string
 *           example: "65f1a2b3c4d5e6f7a8b9c0d3"
 *         content:
 *           type: string
 *           example: "This product has excellent quality."
 *         rating:
 *           type: integer
 *           minimum: 0
 *           maximum: 5
 *           default: 0
 *           example: 5
 *
 *     CommentResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/Comment'
 */

/**
 * @swagger
 * /api/comments:
 *   get:
 *     summary: Get all comments
 *     description: Retrieve all comments. Only admin users can access this endpoint.
 *     tags: [Comments]
 *     operationId: getAllComments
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
 *         description: Number of comments per page
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: Sorting fields
 *       - in: query
 *         name: fields
 *         schema:
 *           type: string
 *         description: Fields to include in the response
 *     responses:
 *       200:
 *         description: Comments retrieved successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *
 *   post:
 *     summary: Create a comment
 *     description: Create a comment for a product. Users and sellers can submit comments. Comments are initially unpublished. Only verified buyers can submit a rating; other comments receive rating 0.
 *     tags: [Comments]
 *     operationId: createComment
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateComment'
 *     responses:
 *       201:
 *         description: Comment created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CommentResponse'
 *       400:
 *         description: Invalid rating or product has already been rated by this user
 *       401:
 *         description: Authentication required
 *       404:
 *         description: User or product not found
 */

/**
 * @swagger
 * /api/comments/product/{id}:
 *   get:
 *     summary: Get comments of a product
 *     description: Retrieve comments for a specific product. Public users can only see published comments. Admin and superAdmin can see all comments.
 *     tags: [Comments]
 *     operationId: getProductComments
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *         description: MongoDB product ID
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
 *         description: Number of comments per page
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: Sorting fields
 *       - in: query
 *         name: fields
 *         schema:
 *           type: string
 *         description: Fields to include in the response
 *     responses:
 *       200:
 *         description: Product comments retrieved successfully
 *       400:
 *         description: Invalid product ID
 */

/**
 * @swagger
 * /api/comments/{id}/publish:
 *   patch:
 *     summary: Toggle comment publication status
 *     description: Toggle the isPublished status of a comment. Only admin users can perform this action.
 *     tags: [Comments]
 *     operationId: toggleCommentPublish
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *         description: MongoDB comment ID
 *     responses:
 *       200:
 *         description: Comment publication status changed successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CommentResponse'
 *       400:
 *         description: Invalid comment ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *       404:
 *         description: Comment not found
 */
import { Router } from "express";
import {
  create,
  getAll,
  getAllPostComments,
  changePublish,
} from "../Controllers/CommentCn.js";
import {
  createCommentValidator,
  commentIdValidator,
  productCommentIdValidator,
  commentQueryValidator,
} from "../Middlewares/Validations/CommentVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const commentRouter = Router();

commentRouter
  .route("/")
  .get(
    isLogin,
    allowRoles("admin"),
    commentQueryValidator,
    exportValidation,
    getAll,
  )
  .post(
    isLogin,
    allowRoles("user", "seller"),
    createCommentValidator,
    exportValidation,
    create,
  );

commentRouter
  .route("/product/:id")
  .get(
    productCommentIdValidator,
    commentQueryValidator,
    exportValidation,
    getAllPostComments,
  );

commentRouter
  .route("/:id/publish")
  .patch(
    isLogin,
    allowRoles("admin"),
    commentIdValidator,
    exportValidation,
    changePublish,
  );

export default commentRouter;
