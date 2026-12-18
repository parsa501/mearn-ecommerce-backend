
/**
 * @swagger
 * tags:
 *   name: ContactMessages
 *   description: Contact form messages management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ContactMessage:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "65f1a2b3c4d5e6f7a8b9c0d1"
 *         fullname:
 *           type: string
 *           example: "Ali Ahmadi"
 *         phoneNumber:
 *           type: string
 *           example: "09123456789"
 *         email:
 *           type: string
 *           example: "ali@example.com"
 *         subject:
 *           type: string
 *           example: "Order support"
 *         message:
 *           type: string
 *           example: "I need help with my recent order."
 *         status:
 *           type: string
 *           enum: [pending, read, answered, closed]
 *           default: pending
 *           example: pending
 *         adminNote:
 *           type: string
 *           example: "The issue has been reviewed."
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CreateContactMessage:
 *       type: object
 *       required:
 *         - fullname
 *         - subject
 *         - message
 *       properties:
 *         fullname:
 *           type: string
 *           example: "Ali Ahmadi"
 *         phoneNumber:
 *           type: string
 *           example: "09123456789"
 *         email:
 *           type: string
 *           format: email
 *           example: "ali@example.com"
 *         subject:
 *           type: string
 *           example: "Order support"
 *         message:
 *           type: string
 *           example: "I need help with my recent order."
 *
 *     UpdateContactMessage:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           enum: [pending, read, answered, closed]
 *           example: answered
 *         adminNote:
 *           type: string
 *           example: "The issue has been resolved."
 *
 *     ContactMessageResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/ContactMessage'
 */

/**
 * @swagger
 * /api/contact-messages:
 *   get:
 *     summary: Get all contact messages
 *     description: Retrieve all contact messages. Only admin users can access this endpoint.
 *     tags: [ContactMessages]
 *     operationId: getAllContactMessages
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
 *         description: Number of messages per page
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
 *         description: Contact messages retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 result:
 *                   type: integer
 *                   example: 10
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/ContactMessage'
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *
 *   post:
 *     summary: Submit a contact message
 *     description: Submit a new contact message. Authentication is not required.
 *     tags: [ContactMessages]
 *     operationId: createContactMessage
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateContactMessage'
 *     responses:
 *       201:
 *         description: Contact message submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ContactMessageResponse'
 *       400:
 *         description: Invalid contact message data
 */

/**
 * @swagger
 * /api/contact-messages/{id}:
 *   get:
 *     summary: Get a contact message
 *     description: Retrieve a contact message by ID. Only admin users can access this endpoint.
 *     tags: [ContactMessages]
 *     operationId: getContactMessage
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *         description: MongoDB contact message ID
 *     responses:
 *       200:
 *         description: Contact message retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ContactMessageResponse'
 *       400:
 *         description: Invalid contact message ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *       404:
 *         description: Contact message not found
 *
 *   patch:
 *     summary: Update a contact message
 *     description: Update the status or admin note of a contact message. Only admin users can access this endpoint.
 *     tags: [ContactMessages]
 *     operationId: updateContactMessage
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *         description: MongoDB contact message ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateContactMessage'
 *     responses:
 *       200:
 *         description: Contact message updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ContactMessageResponse'
 *       400:
 *         description: Invalid contact message ID or update data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *       404:
 *         description: Contact message not found
 *
 *   delete:
 *     summary: Delete a contact message
 *     description: Permanently delete a contact message. Only admin users can access this endpoint.
 *     tags: [ContactMessages]
 *     operationId: deleteContactMessage
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *         description: MongoDB contact message ID
 *     responses:
 *       200:
 *         description: Contact message deleted successfully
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
 *                   example: "Contact message deleted successfully"
 *       400:
 *         description: Invalid contact message ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Access denied
 *       404:
 *         description: Contact message not found
 */

import { Router } from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/ContactMessageCn.js";
import {
  createContactMessageValidator,
  updateContactMessageValidator,
  contactMessageIdValidator,
  contactMessageQueryValidator,
} from "../Middlewares/Validations/ContactMessageVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const contactMessageRouter = Router();

contactMessageRouter.route("/")
  .get(
    isLogin,
    allowRoles("admin"),
    contactMessageQueryValidator,
    exportValidation,
    getAll
  )
  .post(
    createContactMessageValidator,
    exportValidation,
    create
  );

contactMessageRouter.route("/:id")
  .get(
    isLogin,
    allowRoles("admin"),
    contactMessageIdValidator,
    exportValidation,
    getOne
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateContactMessageValidator,
    exportValidation,
    update
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    contactMessageIdValidator,
    exportValidation,
    remove
  );

export default contactMessageRouter;
