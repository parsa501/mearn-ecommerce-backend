
import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/BrandCn.js";
import {
  createBrandValidator,
  updateBrandValidator,
  brandIdValidator,
  brandQueryValidator,
} from "../Middlewares/Validations/BrandVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const brandRouter = express.Router();

brandRouter
  .route("/")
  .post(
    isLogin,
    allowRoles("admin"),
    createBrandValidator,
    exportValidation,
    create,
  )
  .get(brandQueryValidator, exportValidation, getAll);

brandRouter
  .route("/:id")
  .get(
    brandIdValidator,
    brandQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateBrandValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    brandIdValidator,
    exportValidation,
    remove,
  );

export default brandRouter;
