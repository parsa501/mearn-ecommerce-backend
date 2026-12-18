import { Router } from "express";
import {
  create,
  getAll,
  getAllPostComments,
  changePublish,
} from "../Controllers/CommentCn.js";
import {
  createCommentValidator,
  commentIdValidator,
  productCommentIdValidator,
  commentQueryValidator,
} from "../Middlewares/Validations/CommentVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const commentRouter = Router();

commentRouter
  .route("/")
  .get(
    isLogin,
    allowRoles("admin"),
    commentQueryValidator,
    exportValidation,
    getAll,
  )
  .post(
    isLogin,
    allowRoles("user", "seller"),
    createCommentValidator,
    exportValidation,
    create,
  );

commentRouter
  .route("/product/:id")
  .get(
    productCommentIdValidator,
    commentQueryValidator,
    exportValidation,
    getAllPostComments,
  );

commentRouter
  .route("/:id/publish")
  .patch(
    isLogin,
    allowRoles("admin"),
    commentIdValidator,
    exportValidation,
    changePublish,
  );

export default commentRouter;
