
import express from "express";
import {
  reportByStatus,
  orderMonthly,
  userMostCountOrder,
  userMostTotalOrderPrice,
  orderPerCategory,
  totalDiscountIdUsedAmount,
  reportByPaymentStatus,
  sellerMostTotalSales,
  sellerMonthlySales,
  productMostSales,
} from "../Controllers/ReportCn.js";

import isLogin from "../Middlewares/IsLogin.js";
import allowRoles from "../Middlewares/AllowRoles.js";

const reportRouter = express.Router();

reportRouter.use(isLogin, allowRoles("admin"));

reportRouter.get("/status", reportByStatus);
reportRouter.get("/monthly", orderMonthly);
reportRouter.get("/users/most-orders", userMostCountOrder);
reportRouter.get("/users/most-spending", userMostTotalOrderPrice);
reportRouter.get("/categories", orderPerCategory);
reportRouter.get("/discounts/usage", totalDiscountIdUsedAmount);
reportRouter.get("/payments/status", reportByPaymentStatus);
reportRouter.get("/sellers/most-sales", sellerMostTotalSales);
reportRouter.get("/sellers/monthly-sales", sellerMonthlySales);
reportRouter.get("/products/most-sales", productMostSales);

export default reportRouter;
