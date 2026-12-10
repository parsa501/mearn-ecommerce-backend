import express from "express";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/AddressCn.js";

import {
  createAddressValidator,
  updateAddressValidator,
  addressIdValidator,
  addressQueryValidator,
} from "../Middlewares/Validations/AddressVa.js";

import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const addressRouter = express.Router();

addressRouter
  .route("/")
  .post(
    isLogin,
    allowRoles("user", "seller"),
    createAddressValidator,
    exportValidation,
    create,
  )
  .get(
    isLogin,
    allowRoles("user", "seller"),
    addressQueryValidator,
    exportValidation,
    getAll,
  );

addressRouter
  .route("/:id")
  .get(
    isLogin,
    allowRoles("user", "seller"),
    addressIdValidator,
    addressQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("user", "seller"),
    addressIdValidator,
    updateAddressValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("user", "seller"),
    addressIdValidator,
    exportValidation,
    remove,
  );

export default addressRouter;
