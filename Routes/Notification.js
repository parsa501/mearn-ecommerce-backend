
import { Router } from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/NotificationCn.js";
import {
  createNotificationValidator,
  updateNotificationValidator,
  notificationIdValidator,
  notificationQueryValidator,
} from "../Middlewares/Validations/NotificationVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const notificationRouter = Router();

notificationRouter.route("/")
  .get(
    isLogin,
    notificationQueryValidator,
    exportValidation,
    getAll
  )
  .post(
    isLogin,
    allowRoles("admin"),
    createNotificationValidator,
    exportValidation,
    create
  );

notificationRouter.route("/:id")
  .get(
    isLogin,
    notificationIdValidator,
    exportValidation,
    getOne
  )
  .patch(
    isLogin,
    updateNotificationValidator,
    exportValidation,
    update
  )
  .delete(
    isLogin,
    notificationIdValidator,
    exportValidation,
    remove
  );

export default notificationRouter;
