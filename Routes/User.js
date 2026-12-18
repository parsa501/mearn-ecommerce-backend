
import express from "express";
import {
  getAll,
  getOne,
  update,
} from "../Controllers/UserCn.js";
import {
  updateUserValidator,
  userIdValidator,
  userQueryValidator,
} from "../Middlewares/Validations/UserVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const userRouter = express.Router();

userRouter
  .route("/")
  .get(
    isLogin,
    allowRoles("admin"),
    userQueryValidator,
    exportValidation,
    getAll,
  );

userRouter
  .route("/:id")
  .get(
    isLogin,
    userIdValidator,
    userQueryValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    updateUserValidator,
    exportValidation,
    update,
  );

export default userRouter;
