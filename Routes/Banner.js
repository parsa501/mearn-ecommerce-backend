
/**
 * @swagger
 * tags:
 *   name: Banners
 *   description: Banner management APIs
 *
 * components:
 *   schemas:
 *     Banner:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "675a12345678901234567890"
 *         title:
 *           type: string
 *           example: "Summer Sale"
 *         description:
 *           type: string
 *           example: "Special summer discounts"
 *         image:
 *           type: string
 *           example: "banner-123.jpg"
 *         link:
 *           type: string
 *           example: "/products/summer-sale"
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
 *     CreateBanner:
 *       type: object
 *       required:
 *         - title
 *         - image
 *       properties:
 *         title:
 *           type: string
 *           example: "Summer Sale"
 *         description:
 *           type: string
 *           example: "Special summer discounts"
 *         image:
 *           type: string
 *           format: binary
 *         link:
 *           type: string
 *           example: "/products/summer-sale"
 *         isPublished:
 *           type: boolean
 *           example: false
 *
 *     UpdateBanner:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *           example: "Updated Summer Sale"
 *         description:
 *           type: string
 *           example: "Updated banner description"
 *         image:
 *           type: string
 *           format: binary
 *         link:
 *           type: string
 *           example: "/products/new-sale"
 *         isPublished:
 *           type: boolean
 *           example: true
 *
 *     BannerResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/Banner'
 *
 * /api/banners:
 *   get:
 *     summary: Get all banners
 *     description: Returns published banners for public users and all banners for admin and superAdmin roles.
 *     tags: [Banners]
 *     operationId: getAllBanners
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
 *         description: Number of banners per page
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
 *         description: Banners retrieved successfully
 *       400:
 *         description: Invalid query parameters
 *
 *   post:
 *     summary: Create a banner
 *     description: Creates a new banner. Requires admin authentication. Image must be uploaded as a file.
 *     tags: [Banners]
 *     operationId: createBanner
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/CreateBanner'
 *     responses:
 *       201:
 *         description: Banner created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BannerResponse'
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *
 * /api/banners/{id}:
 *   get:
 *     summary: Get a banner by ID
 *     description: Returns a banner by its ID. Unpublished banners are only accessible to admin and superAdmin roles.
 *     tags: [Banners]
 *     operationId: getBannerById
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB banner ID
 *     responses:
 *       200:
 *         description: Banner retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BannerResponse'
 *       400:
 *         description: Invalid banner ID
 *       404:
 *         description: Banner not found
 *
 *   patch:
 *     summary: Update a banner
 *     description: Updates banner information and optionally replaces its image. Requires admin authentication.
 *     tags: [Banners]
 *     operationId: updateBanner
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB banner ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/UpdateBanner'
 *     responses:
 *       200:
 *         description: Banner updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BannerResponse'
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Banner not found
 *
 *   delete:
 *     summary: Delete a banner
 *     description: Deletes a banner and its associated image file. Requires admin authentication.
 *     tags: [Banners]
 *     operationId: deleteBanner
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB banner ID
 *     responses:
 *       204:
 *         description: Banner deleted successfully
 *       400:
 *         description: Invalid banner ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Banner not found
 */
import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/BannerCn.js";
import {
  createBannerValidator,
  updateBannerValidator,
  bannerIdValidator,
  bannerQueryValidator,
} from "../Middlewares/Validations/BannerVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const bannerRouter = express.Router();

bannerRouter
  .route("/")
  .get(bannerQueryValidator, exportValidation, getAll)
  .post(
    isLogin,
    allowRoles("admin"),
    createBannerValidator,
    exportValidation,
    create,
  );

bannerRouter
  .route("/:id")
  .get(bannerIdValidator, exportValidation, getOne)
  .patch(
    isLogin,
    allowRoles("admin"),
    updateBannerValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    bannerIdValidator,
    exportValidation,
    remove,
  );

export default bannerRouter;
