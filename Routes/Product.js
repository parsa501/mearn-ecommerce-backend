
import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/ProductCn.js";
import {
  createProductValidator,
  updateProductValidator,
  productIdValidator,
  productQueryValidator,
} from "../Middlewares/Validations/ProductVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const productRouter = express.Router();

productRouter.route("/")
  .post(
    isLogin,
    allowRoles("admin"),
    createProductValidator,
    exportValidation,
    create,
  )
  .get(
    productQueryValidator,
    exportValidation,
    getAll,
  );

productRouter.route("/:id")
  .get(
    productIdValidator,
    productQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateProductValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    productIdValidator,
    exportValidation,
    remove,
  );

export default productRouter;
