
import { Router } from "express";
import {
  getAll,
  getOne,
  getMyPayments,
} from "../Controllers/PaymentCn.js";
import {
  paymentIdValidator,
  paymentQueryValidator,
} from "../Middlewares/Validations/PaymentVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const paymentRouter = Router();

paymentRouter.route("/")
  .get(
    isLogin,
    allowRoles("admin"),
    paymentQueryValidator,
    exportValidation,
    getAll,
  );

paymentRouter.route("/my")
  .get(
    isLogin,
    allowRoles("user", "seller"),
    paymentQueryValidator,
    exportValidation,
    getMyPayments,
  );

paymentRouter.route("/:id")
  .get(
    isLogin,
    paymentIdValidator,
    exportValidation,
    getOne,
  );

export default paymentRouter;
