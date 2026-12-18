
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
