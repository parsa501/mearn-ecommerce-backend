
import express from "express";
import {
  addItem,
  clear,
  getOne,
  removeItem,
} from "../Controllers/CartCn.js";
import {
  addCartItemValidator,
  removeCartItemValidator,
} from "../Middlewares/Validations/CartVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const cartRouter = express.Router();

cartRouter
  .route("/")
  .get(isLogin, allowRoles("user", "seller"), getOne)
  .post(
    isLogin,
    allowRoles("user", "seller"),
    addCartItemValidator,
    exportValidation,
    addItem,
  )
  .delete(
    isLogin,
    allowRoles("user", "seller"),
    removeCartItemValidator,
    exportValidation,
    removeItem,
  );

cartRouter
  .route("/clear")
  .delete(isLogin, allowRoles("user", "seller"), clear);

export default cartRouter;
