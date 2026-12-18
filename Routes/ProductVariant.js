
import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/ProductVariantCn.js";
import {
  createProductVariantValidator,
  updateProductVariantValidator,
  productVariantIdValidator,
  productVariantQueryValidator,
} from "../Middlewares/Validations/ProductVariantVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const productVariantRouter = express.Router();

productVariantRouter.route("/")
  .post(
    isLogin,
    allowRoles("admin"),
    createProductVariantValidator,
    exportValidation,
    create,
  )
  .get(
    productVariantQueryValidator,
    exportValidation,
    getAll,
  );

productVariantRouter.route("/:id")
  .get(
    productVariantIdValidator,
    productVariantQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateProductVariantValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    productVariantIdValidator,
    exportValidation,
    remove,
  );

export default productVariantRouter;
