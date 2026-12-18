
import express from "express";
import {
  getAll,
  getOne,
  update,
} from "../Controllers/SellerProfileCn.js";

import {
  updateSellerProfileValidator,
  sellerProfileIdValidator,
  sellerProfileQueryValidator,
} from "../Middlewares/Validations/SellerProfileVa.js";

import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const sellerProfileRouter = express.Router();

sellerProfileRouter
  .route("/")
  .get(
    isLogin,
    allowRoles("admin"),
    sellerProfileQueryValidator,
    exportValidation,
    getAll,
  );

sellerProfileRouter
  .route("/:id")
  .get(
    isLogin,
    sellerProfileIdValidator,
    sellerProfileQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    updateSellerProfileValidator,
    exportValidation,
    update,
  );

export default sellerProfileRouter;
