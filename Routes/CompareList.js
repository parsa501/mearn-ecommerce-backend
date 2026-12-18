
import { Router } from "express";
import {
  getOne,
  addProduct,
  removeProduct,
  clear,
} from "../Controllers/CompareListCn.js";
import {
  addCompareProductValidator,
  removeCompareProductValidator,
} from "../Middlewares/Validations/CompareListVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const compareListRouter = Router();

compareListRouter.route("/")
  .get(
    isLogin,
    allowRoles("user", "seller"),
    getOne
  )
  .post(
    isLogin,
    allowRoles("user", "seller"),
    addCompareProductValidator,
    exportValidation,
    addProduct
  )
  .delete(
    isLogin,
    allowRoles("user", "seller"),
    removeCompareProductValidator,
    exportValidation,
    removeProduct
  );

compareListRouter.route("/clear")
  .delete(
    isLogin,
    allowRoles("user", "seller"),
    clear
  );

export default compareListRouter;
