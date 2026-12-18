
import { Router } from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/StoryCn.js";

import {
  createStoryValidator,
  updateStoryValidator,
  storyIdValidator,
  storyQueryValidator,
} from "../Middlewares/Validations/StoryVa.js";

import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";
import upload from "../Middlewares/Upload.js";

const storyRouter = Router();

storyRouter
  .route("/")
  .get(storyQueryValidator, exportValidation, getAll)
  .post(
    isLogin,
    allowRoles("seller"),
    upload.single("media"),
    createStoryValidator,
    exportValidation,
    create,
  );

storyRouter
  .route("/:id")
  .get(
    storyIdValidator,
    exportValidation,
    getOne,
  )
  .patch(
    isLogin,
    allowRoles("seller", "admin"),
    upload.single("media"),
    updateStoryValidator,
    exportValidation,
    update,
  )
  .delete(
    isLogin,
    allowRoles("seller", "admin"),
    storyIdValidator,
    exportValidation,
    remove,
  );

export default storyRouter;
