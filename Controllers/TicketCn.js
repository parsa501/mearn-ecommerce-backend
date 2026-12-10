import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Ticket from "../Models/TicketMd.js";
import Order from "../Models/OrderMd.js";

export const create = catchAsync(async (req, res, next) => {
  const { subject, category, orderId } = req.body;

  if (orderId) {
    const order = await Order.findOne({
      _id: orderId,
      userId: req.userId,
    });

    if (!order) {
      return next(new HandleERROR("Order not found", 404));
    }
  }

  const ticket = await Ticket.create({
    userId: req.userId,
    subject,
    category,
    orderId,
  });

  return res.status(201).json({
    success: true,
    data: ticket,
    message: "Ticket created successfully",
  });
});

export const getAll = catchAsync(async (req, res, next) => {
  const isAdmin = req.role === "admin" || req.role === "superAdmin";

  const features = new ApiFeatures(Ticket, req.query, req.role)
    .addManualFilters(isAdmin ? {} : { userId: req.userId })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();

  const result = await features.execute();

  return res.status(200).json(result);
});

export const getOne = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const isAdmin = req.role === "admin" || req.role === "superAdmin";

  const features = new ApiFeatures(Ticket, req.query, req.role)
    .addManualFilters({
      _id: id,
      ...(isAdmin ? {} : { userId: req.userId }),
    })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();

  const result = await features.execute();

  if (!result || (Array.isArray(result) && !result.length)) {
    return next(new HandleERROR("Ticket not found", 404));
  }

  return res.status(200).json(result);
});

export const update = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { _id, userId, ...updateData } = req.body;

  const ticket = await Ticket.findById(id);

  if (!ticket) {
    return next(new HandleERROR("Ticket not found", 404));
  }

  const updatedTicket = await Ticket.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  return res.status(200).json({
    success: true,
    data: updatedTicket,
    message: "Ticket updated successfully",
  });
});

export const remove = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const ticket = await Ticket.findById(id);

  if (!ticket) {
    return next(new HandleERROR("Ticket not found", 404));
  }

  await Ticket.findByIdAndDelete(id);

  return res.status(200).json({
    success: true,
    message: "Ticket deleted successfully",
  });
});
