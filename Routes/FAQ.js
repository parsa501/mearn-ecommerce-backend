
import { Router } from "express";
import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../Controllers/FAQCn.js";
import {
  createFAQValidator,
  updateFAQValidator,
  faqIdValidator,
  faqQueryValidator,
} from "../Middlewares/Validations/FAQVa.js";
import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";
import exportValidation from "../Middlewares/ExportValidation.js";

const faqRouter = Router();

faqRouter.route("/")
  .get(
    faqQueryValidator,
    exportValidation,
    getAll
  )
  .post(
    isLogin,
    allowRoles("admin"),
    createFAQValidator,
    exportValidation,
    create
  );

faqRouter.route("/:id")
  .get(
    faqIdValidator,
    exportValidation,
    getOne
  )
  .patch(
    isLogin,
    allowRoles("admin"),
    updateFAQValidator,
    exportValidation,
    update
  )
  .delete(
    isLogin,
    allowRoles("admin"),
    faqIdValidator,
    exportValidation,
    remove
  );

export default faqRouter;
