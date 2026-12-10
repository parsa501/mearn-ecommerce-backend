import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/AttributeCn.js";
import {
  createAttributeValidator,
  updateAttributeValidator,
  attributeIdValidator,
  attributeQueryValidator,
} from "../Middlewares/Validations/AttributeVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const attributeRouter = express.Router();

attributeRouter
  .route("/")
  .post(
    isLogin,
    allowRoles("admin"),
    createAttributeValidator,
    exportValidation,
    create,
  )
  .get(attributeQueryValidator, exportValidation, getAll);

attributeRouter
  .route("/:id")
  .get(attributeIdValidator, attributeQueryValidator, exportValidation, getOne)
  .patch(
    isLogin,
    allowRoles("admin"),
    updateAttributeValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    attributeIdValidator,
    exportValidation,
    remove,
  );

export default attributeRouter;
