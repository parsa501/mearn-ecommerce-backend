
import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/ProductListingCn.js";
import {
  createProductListingValidator,
  updateProductListingValidator,
  productListingIdValidator,
  productListingQueryValidator,
} from "../Middlewares/Validations/ProductListingVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const productListingRouter = express.Router();

productListingRouter.route("/")
  .post(
    isLogin,
    allowRoles("seller"),
    createProductListingValidator,
    exportValidation,
    create,
  )
  .get(
    productListingQueryValidator,
    exportValidation,
    getAll,
  );

productListingRouter.route("/:id")
  .get(
    productListingIdValidator,
    productListingQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("seller", "admin"),
    updateProductListingValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("seller", "admin"),
    productListingIdValidator,
    exportValidation,
    remove,
  );

export default productListingRouter;
