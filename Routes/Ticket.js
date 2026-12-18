
import { Router } from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/TicketCn.js";

import {
  createTicketValidator,
  updateTicketValidator,
  ticketIdValidator,
  ticketQueryValidator,
} from "../Middlewares/Validations/TicketVa.js";

import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const ticketRouter = Router();

ticketRouter
  .route("/")
  .get(
    isLogin,
    ticketQueryValidator,
    exportValidation,
    getAll,
  )
  .post(
    isLogin,
    allowRoles("user", "seller"),
    createTicketValidator,
    exportValidation,
    create,
  );

ticketRouter
  .route("/:id")
  .get(
    isLogin,
    ticketIdValidator,
    ticketQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateTicketValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    ticketIdValidator,
    exportValidation,
    remove,
  );

export default ticketRouter;
