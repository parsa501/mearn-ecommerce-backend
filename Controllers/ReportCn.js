import { catchAsync } from "vanta-api";
import Order from "../Models/OrderMd.js";
import Payment from "../Models/PaymentMd.js";

const getDateFilter = (query) => {
  const filter = {};

  if (query.startDate || query.endDate) {
    filter.createdAt = {};

    if (query.startDate) {
      filter.createdAt.$gte = new Date(query.startDate);
    }

    if (query.endDate) {
      filter.createdAt.$lte = new Date(query.endDate);
    }
  }

  return filter;
};

const getPagination = (query) => {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.max(Number(query.limit) || 10, 1);

  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
};

const executeReport = async (Model, pipeline, query, sort = {}) => {
  const { page, limit, skip } = getPagination(query);

  const result = await Model.aggregate([
    ...pipeline,
    {
      $facet: {
        data: [{ $sort: sort }, { $skip: skip }, { $limit: limit }],
        total: [{ $count: "count" }],
      },
    },
  ]);

  const data = result[0]?.data || [];
  const total = result[0]?.total[0]?.count || 0;

  return {
    success: true,
    results: data.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data,
  };
};

const paidOrderStages = [
  {
    $lookup: {
      from: "payments",
      let: { orderId: "$_id" },
      pipeline: [
        {
          $match: {
            $expr: { $eq: ["$orderId", "$$orderId"] },
            status: "success",
          },
        },
        {
          $sort: { paymentDate: -1, createdAt: -1 },
        },
        {
          $limit: 1,
        },
        {
          $project: {
            amount: 1,
            paymentDate: 1,
            createdAt: 1,
          },
        },
      ],
      as: "successfulPayment",
    },
  },
  {
    $match: {
      status: { $ne: "cancelled" },
      "successfulPayment.0": { $exists: true },
    },
  },
  {
    $addFields: {
      successfulPayment: {
        $arrayElemAt: ["$successfulPayment", 0],
      },
    },
  },
];

// 1. Report orders by status
export const reportByStatus = catchAsync(async (req, res, next) => {
  const result = await executeReport(
    Order,
    [
      { $match: getDateFilter(req.query) },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
          totalPrice: { $sum: "$totalPrice" },
          totalDiscount: { $sum: "$totalDiscount" },
          finalPrice: { $sum: "$finalPrice" },
        },
      },
      {
        $project: {
          status: "$_id",
          count: 1,
          totalPrice: 1,
          totalDiscount: 1,
          finalPrice: 1,
          _id: 0,
        },
      },
    ],
    req.query,
    { count: -1 },
  );

  return res.status(200).json(result);
});

// 2. Monthly orders and revenue
export const orderMonthly = catchAsync(async (req, res, next) => {
  const result = await executeReport(
    Order,
    [
      { $match: getDateFilter(req.query) },
      ...paidOrderStages,
      {
        $group: {
          _id: {
            year: { $year: "$successfulPayment.paymentDate" },
            month: { $month: "$successfulPayment.paymentDate" },
          },
          orderCount: { $sum: 1 },
          totalRevenue: {
            $sum: "$successfulPayment.amount",
          },
        },
      },
      {
        $project: {
          year: "$_id.year",
          month: "$_id.month",
          orderCount: 1,
          totalRevenue: 1,
          _id: 0,
        },
      },
    ],
    req.query,
    { year: -1, month: -1 },
  );

  return res.status(200).json(result);
});

// 3. Users with the most orders
export const userMostCountOrder = catchAsync(async (req, res, next) => {
  const result = await executeReport(
    Order,
    [
      { $match: getDateFilter(req.query) },
      ...paidOrderStages,
      {
        $group: {
          _id: "$userId",
          orderCount: { $sum: 1 },
          totalPurchase: { $sum: "$successfulPayment.amount" },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $unwind: {
          path: "$user",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          userId: "$_id",
          fullName: "$user.fullName",
          phoneNumber: "$user.phoneNumber",
          orderCount: 1,
          totalPurchase: 1,
          _id: 0,
        },
      },
    ],
    req.query,
    { orderCount: -1 },
  );

  return res.status(200).json(result);
});

// 4. Users with the highest purchase amount
export const userMostTotalOrderPrice = catchAsync(async (req, res, next) => {
  const result = await executeReport(
    Order,
    [
      { $match: getDateFilter(req.query) },
      ...paidOrderStages,
      {
        $group: {
          _id: "$userId",
          orderCount: { $sum: 1 },
          totalPurchase: {
            $sum: "$successfulPayment.amount",
          },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $unwind: {
          path: "$user",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          userId: "$_id",
          fullName: "$user.fullName",
          phoneNumber: "$user.phoneNumber",
          orderCount: 1,
          totalPurchase: 1,
          _id: 0,
        },
      },
    ],
    req.query,
    { totalPurchase: -1 },
  );

  return res.status(200).json(result);
});

// 5. Sales by category
export const orderPerCategory = catchAsync(async (req, res, next) => {
  const result = await executeReport(
    Order,
    [
      { $match: getDateFilter(req.query) },
      ...paidOrderStages,
      { $unwind: "$items" },
      {
        $lookup: {
          from: "products",
          localField: "items.productId",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      {
        $group: {
          _id: "$product.categoryId",
          productCount: { $addToSet: "$items.productId" },
          quantitySold: { $sum: "$items.quantity" },
          totalSales: { $sum: "$items.totalPrice" },
        },
      },
      {
        $project: {
          categoryId: "$_id",
          productCount: { $size: "$productCount" },
          quantitySold: 1,
          totalSales: 1,
          _id: 0,
        },
      },
    ],
    req.query,
    { totalSales: -1 },
  );

  return res.status(200).json(result);
});

// 6. Discount usage and total savings
export const totalDiscountIdUsedAmount = catchAsync(async (req, res, next) => {
  const result = await executeReport(
    Order,
    [
      { $match: getDateFilter(req.query) },
      ...paidOrderStages,
      {
        $match: {
          discountId: { $ne: null },
        },
      },
      {
        $group: {
          _id: "$discountId",
          usageCount: { $sum: 1 },
          totalDiscount: { $sum: "$totalDiscount" },
          totalOrderAmount: { $sum: "$finalPrice" },
        },
      },
      {
        $lookup: {
          from: "discounts",
          localField: "_id",
          foreignField: "_id",
          as: "discount",
        },
      },
      {
        $unwind: {
          path: "$discount",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          discountId: "$_id",
          code: "$discount.code",
          usageCount: 1,
          totalDiscount: 1,
          totalOrderAmount: 1,
          _id: 0,
        },
      },
    ],
    req.query,
    { totalDiscount: -1 },
  );

  return res.status(200).json(result);
});

// 7. Report payments by status
export const reportByPaymentStatus = catchAsync(async (req, res, next) => {
  const result = await executeReport(
    Payment,
    [
      { $match: getDateFilter(req.query) },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
          totalAmount: { $sum: "$amount" },
        },
      },
      {
        $project: {
          status: "$_id",
          count: 1,
          totalAmount: 1,
          _id: 0,
        },
      },
    ],
    req.query,
    { count: -1 },
  );

  return res.status(200).json(result);
});

// 8. Sellers with the highest sales
export const sellerMostTotalSales = catchAsync(async (req, res, next) => {
  const result = await executeReport(
    Order,
    [
      { $match: getDateFilter(req.query) },
      ...paidOrderStages,
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.sellerId",
          orderIds: { $addToSet: "$_id" },
          productCount: { $sum: "$items.quantity" },
          totalSales: { $sum: "$items.totalPrice" },
        },
      },
      {
        $lookup: {
          from: "sellerprofiles",
          localField: "_id",
          foreignField: "_id",
          as: "seller",
        },
      },
      {
        $unwind: {
          path: "$seller",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          sellerId: "$_id",
          orderCount: { $size: "$orderIds" },
          productCount: 1,
          totalSales: 1,
          seller: 1,
          _id: 0,
        },
      },
    ],
    req.query,
    { totalSales: -1 },
  );

  return res.status(200).json(result);
});

// 9. Monthly sales by seller
export const sellerMonthlySales = catchAsync(async (req, res, next) => {
  const result = await executeReport(
    Order,
    [
      { $match: getDateFilter(req.query) },
      ...paidOrderStages,
      { $unwind: "$items" },
      {
        $group: {
          _id: {
            sellerId: "$items.sellerId",
            year: { $year: "$successfulPayment.paymentDate" },
            month: { $month: "$successfulPayment.paymentDate" },
          },
          orderIds: { $addToSet: "$_id" },
          productCount: { $sum: "$items.quantity" },
          totalSales: { $sum: "$items.totalPrice" },
        },
      },
      {
        $lookup: {
          from: "sellerprofiles",
          localField: "_id.sellerId",
          foreignField: "_id",
          as: "seller",
        },
      },
      {
        $unwind: {
          path: "$seller",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          sellerId: "$_id.sellerId",
          year: "$_id.year",
          month: "$_id.month",
          orderCount: { $size: "$orderIds" },
          productCount: 1,
          totalSales: 1,
          seller: 1,
          _id: 0,
        },
      },
    ],
    req.query,
    { year: -1, month: -1, totalSales: -1 },
  );

  return res.status(200).json(result);
});

// 10. Best-selling products
export const productMostSales = catchAsync(async (req, res, next) => {
  const result = await executeReport(
    Order,
    [
      { $match: getDateFilter(req.query) },
      ...paidOrderStages,
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.productId",
          quantitySold: { $sum: "$items.quantity" },
          totalSales: { $sum: "$items.totalPrice" },
          orderIds: { $addToSet: "$_id" },
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product",
        },
      },
      {
        $unwind: {
          path: "$product",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          productId: "$_id",
          title: "$product.title",
          quantitySold: 1,
          totalSales: 1,
          orderCount: { $size: "$orderIds" },
          _id: 0,
        },
      },
    ],
    req.query,
    { quantitySold: -1 },
  );

  return res.status(200).json(result);
});
