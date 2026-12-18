
import { Router } from "express";
import {
  getAll,
  getOne,
  update,
  getMyShipments,
} from "../Controllers/ShipmentCn.js";

import {
  updateShipmentValidator,
  shipmentIdValidator,
  shipmentQueryValidator,
} from "../Middlewares/Validations/ShipmentVa.js";

import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const shipmentRouter = Router();

shipmentRouter
  .route("/")
  .get(
    isLogin,
    allowRoles("admin"),
    shipmentQueryValidator,
    exportValidation,
    getAll,
  );

shipmentRouter
  .route("/my")
  .get(
    isLogin,
    allowRoles("user", "seller"),
    shipmentQueryValidator,
    exportValidation,
    getMyShipments,
  );

shipmentRouter
  .route("/:id")
  .get(
    isLogin,
    allowRoles("user", "seller", "admin"),
    shipmentIdValidator,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("seller", "admin"),
    updateShipmentValidator,
    exportValidation,
    update,
  );

export default shipmentRouter;
