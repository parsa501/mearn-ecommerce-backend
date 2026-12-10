import express from "express";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/AdvertisementCn.js";

import {
  createAdvertisementValidator,
  updateAdvertisementValidator,
  advertisementIdValidator,
  advertisementQueryValidator,
} from "../Middlewares/Validations/AdvertisementVa.js";

import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const advertisementRouter = express.Router();

advertisementRouter
  .route("/")
  .get(advertisementQueryValidator, exportValidation, getAll)
  .post(
    isLogin,
    allowRoles("admin"),
    createAdvertisementValidator,
    exportValidation,
    create,
  );

advertisementRouter
  .route("/:id")
  .get(advertisementIdValidator, exportValidation, getOne)
  .patch(
    isLogin,
    allowRoles("admin"),
    updateAdvertisementValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    advertisementIdValidator,
    exportValidation,
    remove,
  );

export default advertisementRouter;
