
import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/WarrantyCn.js";
import {
  createWarrantyValidator,
  updateWarrantyValidator,
  warrantyIdValidator,
  warrantyQueryValidator,
} from "../Middlewares/Validations/WarrantyVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const warrantyRouter = express.Router();

warrantyRouter
  .route("/")
  .get(warrantyQueryValidator, exportValidation, getAll)
  .post(
    isLogin,
    allowRoles("admin"),
    createWarrantyValidator,
    exportValidation,
    create,
  );

warrantyRouter
  .route("/:id")
  .get(warrantyIdValidator, exportValidation, getOne)
  .patch(
    isLogin,
    allowRoles("admin"),
    updateWarrantyValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    warrantyIdValidator,
    exportValidation,
    remove,
  );

export default warrantyRouter;
