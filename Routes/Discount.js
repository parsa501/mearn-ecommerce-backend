
import { Router } from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
  checkDiscountCode,
} from "../Controllers/DiscountCn.js";
import {
  createDiscountValidator,
  updateDiscountValidator,
  checkDiscountCodeValidator,
  discountIdValidator,
  discountQueryValidator,
} from "../Middlewares/Validations/DiscountVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const discountRouter = Router();

discountRouter.route("/")
  .post(
    isLogin,
    allowRoles("admin"),
    createDiscountValidator,
    exportValidation,
    create
  )
  .get(
    isLogin,
    allowRoles("admin"),
    discountQueryValidator,
    exportValidation,
    getAll
  );

discountRouter.route("/check")
  .post(
    isLogin,
    allowRoles("user", "seller"),
    checkDiscountCodeValidator,
    exportValidation,
    checkDiscountCode
  );

discountRouter.route("/:id")
  .get(
    isLogin,
    allowRoles("admin"),
    discountIdValidator,
    discountQueryValidator,
    exportValidation,
    getOne
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateDiscountValidator,
    exportValidation,
    update
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    discountIdValidator,
    exportValidation,
    remove
  );

export default discountRouter;
