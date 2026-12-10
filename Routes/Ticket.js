
import { Router } from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/TicketCn.js";

const ticketRouter = Router();

ticketRouter.route("/")
  .get(getAll)
  .post(create);

ticketRouter.route("/:id")
  .get(getOne)
  .patch(update)
  .delete(remove);

export default ticketRouter;
