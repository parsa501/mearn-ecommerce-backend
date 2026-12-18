
import { Router } from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/ServiceCn.js";

import {
  createServiceValidator,
  updateServiceValidator,
  serviceIdValidator,
  serviceQueryValidator,
} from "../Middlewares/Validations/ServiceVa.js";

import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const serviceRouter = Router();

serviceRouter
  .route("/")
  .get(serviceQueryValidator, exportValidation, getAll)
  .post(
    isLogin,
    allowRoles("admin"),
    createServiceValidator,
    exportValidation,
    create,
  );

serviceRouter
  .route("/:id")
  .get(
    serviceIdValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateServiceValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    serviceIdValidator,
    exportValidation,
    remove,
  );

export default serviceRouter;
