
/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Shopping cart management APIs
 *
 * components:
 *   schemas:
 *     CartItem:
 *       type: object
 *       properties:
 *         productId:
 *           type: string
 *           example: "675a12345678901234567890"
 *         listingId:
 *           type: string
 *           example: "675a12345678901234567891"
 *         productVariantId:
 *           type: string
 *           nullable: true
 *           example: "675a12345678901234567892"
 *         cartQuantity:
 *           type: integer
 *           minimum: 1
 *           example: 2
 *         price:
 *           type: number
 *           minimum: 0
 *           example: 1500000
 *         priceAfterDiscount:
 *           type: number
 *           minimum: 0
 *           example: 1350000
 *
 *     Cart:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "675a12345678901234567890"
 *         userId:
 *           type: string
 *           example: "675a12345678901234567891"
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CartItem'
 *         totalPrice:
 *           type: number
 *           example: 3000000
 *         totalPriceAfterDiscount:
 *           type: number
 *           example: 2700000
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CartResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/Cart'
 *         message:
 *           type: string
 *           example: "Item added to cart successfully"
 *
 *     CartItemRequest:
 *       type: object
 *       required:
 *         - listingId
 *       properties:
 *         listingId:
 *           type: string
 *           example: "675a12345678901234567891"
 *
 * /api/cart:
 *   get:
 *     summary: Get the current user's cart
 *     description: Retrieves the authenticated user's cart, removes unavailable items, adjusts quantities and prices, and recalculates totals when necessary. Creates an empty cart if one does not exist.
 *     tags: [Cart]
 *     operationId: getCart
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Cart retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CartResponse'
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User or seller access required
 *
 *   post:
 *     summary: Add an item to the cart
 *     description: Adds one unit of a product listing to the authenticated user's cart. If the listing already exists, its quantity increases by one. The listing, product and seller must be available.
 *     tags: [Cart]
 *     operationId: addCartItem
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CartItemRequest'
 *     responses:
 *       200:
 *         description: Item added to cart successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CartResponse'
 *       400:
 *         description: Invalid listing ID, unavailable listing, out of stock, or maximum available quantity reached
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User or seller access required
 *       404:
 *         description: Product listing not found
 *
 *   delete:
 *     summary: Remove one unit of an item from the cart
 *     description: Decreases the quantity of the specified listing by one. Removes the item entirely when its quantity reaches zero.
 *     tags: [Cart]
 *     operationId: removeCartItem
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CartItemRequest'
 *     responses:
 *       200:
 *         description: Item removed from cart successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CartResponse'
 *       400:
 *         description: Listing ID is required or invalid
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User or seller access required
 *       404:
 *         description: Cart or item not found
 *
 * /api/cart/clear:
 *   delete:
 *     summary: Clear the cart
 *     description: Removes all items from the authenticated user's cart and resets both total prices to zero. Creates an empty cart if one does not exist.
 *     tags: [Cart]
 *     operationId: clearCart
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Cart cleared successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CartResponse'
 *       401:
 *         description: Authentication required
 *       403:
 *         description: User or seller access required
 */

import express from "express";
import {
  addItem,
  clear,
  getOne,
  removeItem,
} from "../Controllers/CartCn.js";
import {
  addCartItemValidator,
  removeCartItemValidator,
} from "../Middlewares/Validations/CartVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const cartRouter = express.Router();

cartRouter
  .route("/")
  .get(isLogin, allowRoles("user", "seller"), getOne)
  .post(
    isLogin,
    allowRoles("user", "seller"),
    addCartItemValidator,
    exportValidation,
    addItem,
  )
  .delete(
    isLogin,
    allowRoles("user", "seller"),
    removeCartItemValidator,
    exportValidation,
    removeItem,
  );

cartRouter
  .route("/clear")
  .delete(isLogin, allowRoles("user", "seller"), clear);

export default cartRouter;
