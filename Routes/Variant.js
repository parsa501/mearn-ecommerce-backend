
import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/VariantCn.js";
import {
  createVariantValidator,
  updateVariantValidator,
  variantIdValidator,
  variantQueryValidator,
} from "../Middlewares/Validations/VariantVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const variantRouter = express.Router();

variantRouter
  .route("/")
  .get(variantQueryValidator, exportValidation, getAll)
  .post(
    isLogin,
    allowRoles("admin"),
    createVariantValidator,
    exportValidation,
    create,
  );

variantRouter
  .route("/:id")
  .get(variantIdValidator, exportValidation, getOne)
  .patch(
    isLogin,
    allowRoles("admin"),
    updateVariantValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    variantIdValidator,
    exportValidation,
    remove,
  );

export default variantRouter;
