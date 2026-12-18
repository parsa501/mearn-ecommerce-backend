
import { Router } from "express";
import {
  getAll,
  getOne,
} from "../Controllers/UserActivityCn.js";
import {
  userActivityIdValidator,
  userActivityQueryValidator,
} from "../Middlewares/Validations/UserActivityVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const userActivityRouter = Router();

userActivityRouter
  .route("/")
  .get(
    isLogin,
    userActivityQueryValidator,
    exportValidation,
    getAll,
  );

userActivityRouter
  .route("/:id")
  .get(
    isLogin,
    userActivityIdValidator,
    exportValidation,
    getOne,
  );

export default userActivityRouter;
