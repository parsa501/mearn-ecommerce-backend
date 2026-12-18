
import { Router } from "express";
import {
  getAll,
  getOne,
  update,
  payment,
  callBackPayment,
} from "../Controllers/OrderCn.js";
import {
  paymentOrderValidator,
  updateOrderValidator,
  orderIdValidator,
  orderQueryValidator,
  orderCallbackValidator,
} from "../Middlewares/Validations/OrderVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const orderRouter = Router();

orderRouter.route("/")
  .get(isLogin, orderQueryValidator, exportValidation, getAll);

orderRouter.route("/payment")
  .post(
    isLogin,
    allowRoles("user", "seller"),
    paymentOrderValidator,
    exportValidation,
    payment,
  );

orderRouter.route("/zarinpal/callback")
  .get(orderCallbackValidator, exportValidation, callBackPayment);

orderRouter.route("/:id")
  .get(
    isLogin,
    orderIdValidator,
    orderQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateOrderValidator,
    exportValidation,
    update,
  );

export default orderRouter;
