import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/BannerCn.js";
import {
  createBannerValidator,
  updateBannerValidator,
  bannerIdValidator,
  bannerQueryValidator,
} from "../Middlewares/Validations/BannerVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const bannerRouter = express.Router();

bannerRouter
  .route("/")
  .get(bannerQueryValidator, exportValidation, getAll)
  .post(
    isLogin,
    allowRoles("admin"),
    createBannerValidator,
    exportValidation,
    create,
  );

bannerRouter
  .route("/:id")
  .get(bannerIdValidator, exportValidation, getOne)
  .patch(
    isLogin,
    allowRoles("admin"),
    updateBannerValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    bannerIdValidator,
    exportValidation,
    remove,
  );

export default bannerRouter;
