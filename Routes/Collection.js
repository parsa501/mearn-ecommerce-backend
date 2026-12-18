
import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/CollectionCn.js";
import {
  createCollectionValidator,
  updateCollectionValidator,
  collectionIdValidator,
  collectionQueryValidator,
} from "../Middlewares/Validations/CollectionVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const collectionRouter = express.Router();

collectionRouter.route("/")
  .post(
    isLogin,
    allowRoles("admin"),
    createCollectionValidator,
    exportValidation,
    create
  )
  .get(
    collectionQueryValidator,
    exportValidation,
    getAll
  );

collectionRouter.route("/:id")
  .get(
    collectionIdValidator,
    collectionQueryValidator,
    exportValidation,
    getOne
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateCollectionValidator,
    exportValidation,
    update
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    collectionIdValidator,
    exportValidation,
    remove
  );

export default collectionRouter;
