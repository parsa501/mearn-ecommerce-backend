
import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/CategoryCn.js";
import {
  createCategoryValidator,
  updateCategoryValidator,
  categoryIdValidator,
  categoryQueryValidator,
} from "../Middlewares/Validations/CategoryVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const categoryRouter = express.Router();

categoryRouter
  .route("/")
  .post(
    isLogin,
    allowRoles("admin"),
    createCategoryValidator,
    exportValidation,
    create,
  )
  .get(categoryQueryValidator, exportValidation, getAll);

categoryRouter
  .route("/:id")
  .get(
    categoryIdValidator,
    categoryQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateCategoryValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    categoryIdValidator,
    exportValidation,
    remove,
  );

export default categoryRouter;
