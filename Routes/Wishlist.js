
import { Router } from "express";
import {
  getOne,
  addProduct,
  removeProduct,
  clear,
} from "../Controllers/WishlistCn.js";
import {
  addWishlistProductValidator,
  removeWishlistProductValidator,
} from "../Middlewares/Validations/WishlistVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const wishlistRouter = Router();

wishlistRouter
  .route("/")
  .get(isLogin, getOne)
  .post(
    isLogin,
    addWishlistProductValidator,
    exportValidation,
    addProduct,
  )
  .delete(
    isLogin,
    removeWishlistProductValidator,
    exportValidation,
    removeProduct,
  );

wishlistRouter
  .route("/clear")
  .delete(isLogin, clear);

export default wishlistRouter;
