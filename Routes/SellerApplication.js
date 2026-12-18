
import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
} from "../Controllers/SellerApplicationCn.js";

import {
  createSellerApplicationValidator,
  updateSellerApplicationValidator,
  reviewSellerApplicationValidator,
  sellerApplicationIdValidator,
  sellerApplicationQueryValidator,
} from "../Middlewares/Validations/SellerApplicationVa.js";

import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const sellerApplicationRouter = express.Router();

sellerApplicationRouter
  .route("/")
  .post(
    isLogin,
    allowRoles("user"),
    createSellerApplicationValidator,
    exportValidation,
    create,
  )
  .get(
    isLogin,
    allowRoles("admin"),
    sellerApplicationQueryValidator,
    exportValidation,
    getAll,
  );

sellerApplicationRouter
  .route("/:id")
  .get(
    isLogin,
    sellerApplicationIdValidator,
    sellerApplicationQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    updateSellerApplicationValidator,
    exportValidation,
    update,
  );

export default sellerApplicationRouter;
