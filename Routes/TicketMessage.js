
import { Router } from "express";
import {
  create,
  getAll,
} from "../Controllers/TicketMessageCn.js";
import {
  createTicketMessageValidator,
  ticketMessageQueryValidator,
} from "../Middlewares/Validations/TicketMessageVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const ticketMessageRouter = Router();

ticketMessageRouter
  .route("/ticket/:ticketId")
  .get(
    isLogin,
    ticketMessageQueryValidator,
    exportValidation,
    getAll,
  )
  .post(
    isLogin,
    createTicketMessageValidator,
    exportValidation,
    create,
  );

export default ticketMessageRouter;
