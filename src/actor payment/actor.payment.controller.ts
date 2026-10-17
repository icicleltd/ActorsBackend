import { NextFunction, Request, Response } from "express";
import catchAsync from "../shared/catchAsync";
import { ActorPaymentService } from "./actor.payment.services";
import sendResponse from "../shared/sendResponse";
import { AppError } from "../middleware/error";
import { Types } from "mongoose";

const actorPaymentInfo = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.query.id as string;
    const search = req.query.search as string;
    const alive = req.query.alive as string;
    const limit = parseInt(req.query.limit as string) || 20;
    const page = parseInt(req.query.page as string) || 1;
    const sortBy = (req.query.sortBy as string) || "createdAt";
    const sortWith: 1 | -1 = req.query.sortWith === "asc" ? 1 : -1;
    const year = parseInt(req.query.year as string);
    const status = (req.query.status as "paid" | "pending") || "pending";

    const result = await ActorPaymentService.actorPaymentInfo(
      id,
      search,
      limit,
      sortBy,
      sortWith,
      alive,
      year,
      status,
      page,
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Actor get successfully",
      data: result,
    });
  },
);
const notifyActorForPayment = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const payload = req.body;
    const result = await ActorPaymentService.notifyActorForPayment(payload);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Notify payment successfully",
      data: result,
    });
  },
);

const fetchNotifyPayments = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const idNo = req.query.uid as string;
    const result = await ActorPaymentService.fetchNotifyPayments(idNo);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Fetch Notify payment successfully",
      data: result,
    });
  },
);

const paymentSubmitted = catchAsync(
  async (req: Request & { user?: any }, res: Response, next: NextFunction) => {
    const {
      notifyPaymentId,
      senderNumber,
      transactionId,
      type,
      year,
      amount,
      method,
      bankName,
      accountNo,
      date,
    } = req.body;
    const actorId = req.user.data._id;
    const idNo = req.body.uid as string;
    const result = await ActorPaymentService.paymentSubmitted({
      senderNumber,
      transactionId,
      notifyPaymentId,
      actorId,
      type,
      year,
      amount,
      idNo,
      method,
      bankName,
      accountNo,
      date,
    });
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Payment submitted successfully",
      data: result,
    });
  },
);
const fetchActorPayments = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const idNo = req.query.uid as string;
    const result = await ActorPaymentService.fetchActorPayments(idNo);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Fetch Notify payment successfully",
      data: result,
    });
  },
);
const verifyActorPayment = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { notifyPayment } = req.body;
    const result = await ActorPaymentService.verifyActorPayment(notifyPayment);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Payment verify successfully",
      data: result,
    });
  },
);
const getPaymentDashboardStats = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { year } = req.query;
    const yearlyFee = parseInt(req.query.yearlyFee as string);
    const result = await ActorPaymentService.getPaymentDashboardStats({
      year: Number(year),
      yearlyFee,
    });
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Payment stats get successfully",
      data: result,
    });
  },
);

const getMergedPayments = catchAsync(async (req: Request, res: Response) => {
  const id = req.query.id as string;
  const search = req.query.search as string;
  const limit = parseInt(req.query.limit as string) || 20;
  const page = parseInt(req.query.page as string) || 1;
  const sortBy = (req.query.sortBy as string) || "createdAt";
  const sortOrder: 1 | -1 = req.query.sortWith === "asc" ? 1 : -1;
  const year = req.query.year ? Number(req.query.year) : undefined;
  const filter = req.query.filter as "unpaid" | "needVerified" | "paid";
  const skip = (page - 1) * limit;

  const result = await ActorPaymentService.getMergedPaymentsFromDB({
    search,
    limit,
    page,
    skip,
    sortBy,
    sortOrder,
    filter,
    year,
  });
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Payments retrieved successfully",
    data: result,
  });

  // res.status(200).json({
  //   success: true,
  //   message: "Payments retrieved successfully",
  //   meta: result.meta,
  //   data: result.data,
  // });
});
const yearlyActorPaymentStats = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.query.id as string;
    const search = req.query.search as string;
    const limit = parseInt(req.query.limit as string) || 20;
    const page = parseInt(req.query.page as string) || 1;
    const sortBy = (req.query.sortBy as string) || "createdAt";
    const sortOrder: 1 | -1 = req.query.sortWith === "asc" ? 1 : -1;
    const year = req.query.year ? Number(req.query.year) : undefined;
    const filter = req.query.filter as "unpaid" | "needVerified" | "paid";
    const skip = (page - 1) * limit;

    const result = await ActorPaymentService.yearlyActorPaymentStats({
      search,
      limit,
      page,
      skip,
      sortBy,
      sortOrder,
      filter,
      year,
    });
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Payments stats successfully",
      data: result,
    });

    // res.status(200).json({
    //   success: true,
    //   message: "Payments retrieved successfully",
    //   meta: result.meta,
    //   data: result.data,
    // });
  },
);
const recordActorPayment = catchAsync(
  async (req: Request & { user?: any }, res: Response) => {
    const userId = req.user.data._id;
    const result = await ActorPaymentService.recordActorPayment(
      req.body,
      userId,
    );
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Payments record successfully",
      data: result,
    });

    // res.status(200).json({
    //   success: true,
    //   message: "Payments retrieved successfully",
    //   meta: result.meta,
    //   data: result.data,
    // });
  },
);

const actorPaymentHistory = catchAsync(async (req: Request, res: Response) => {
  const id = req.query.id as string;
  const search = req.query.search as string;
  const limit = parseInt(req.query.limit as string) || 20;
  const page = parseInt(req.query.page as string) || 1;
  const sortBy = (req.query.sortBy as string) || "createdAt";
  const sortOrder: 1 | -1 = req.query.sortWith === "asc" ? 1 : -1;
  const year = req.query.year ? Number(req.query.year) : undefined;

  const filter = req.query.filter as "unpaid" | "all" | "paid";
  const lifeTime = req.query.lifeTime === "true" ? true : false;
  const passedAway = req.query.passedAway === "true" ? true : false;

  const skip = (page - 1) * limit;

  const result = await ActorPaymentService.actorPaymentHistory({
    search,
    limit,
    page,
    skip,
    sortBy,
    sortOrder,
    filter,
    year,
    lifeTime,
    passedAway,
  });
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Payments stats successfully",
    data: result,
  });
});
const getYearlyActorPaymentStatus = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.query.id as string;
    const search = req.query.search as string;
    const limit = parseInt(req.query.limit as string) || 20;
    const page = parseInt(req.query.page as string) || 1;
    const sortBy = (req.query.sortBy as string) || "createdAt";
    const sortOrder: 1 | -1 = req.query.sortWith === "asc" ? 1 : -1;
    const year = req.query.year ? Number(req.query.year) : undefined;
    const lifeTime = req.query.lifeTime === "true" ? true : false;
    const passedAway = req.query.passedAway === "true" ? true : false;

    const filter = req.query.filter as "unpaid" | "all" | "paid";

    const skip = (page - 1) * limit;

    const result = await ActorPaymentService.getYearlyActorPaymentStatus({
      search,
      limit,
      page,
      skip,
      sortBy,
      sortOrder,
      filter,
      year,
      lifeTime,
      passedAway,
    });
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Payments stats successfully",
      data: result,
    });
  },
);

const getPaymentReportCursor = catchAsync(
  async (req: Request, res: Response) => {
    const year = req.query.year;
    const status = req.query.status as
      | "needVerified"
      | "paid"
      | "unpaid"
      | "all";
    const type = "membership";

    const result = await ActorPaymentService.getPaymentReportCursor({
      year: Number(year),
      status,
      type,
    });
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Payments report get successfully",
      data: result,
    });
  },
);
const actorUnpaidYearList = catchAsync(async (req: Request, res: Response) => {
  const idNo = req.query.idNo as string;

  const result = await ActorPaymentService.actorUnpaidYearList(idNo);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Actor unpaid years get successfully",
    data: result,
  });
});
const generateMemberShipBilling = catchAsync(
  async (req: Request & { user?: any }, res: Response) => {
    const userId = req.user.data?._id;
    if (!userId) throw new AppError(403, "Unauthorized.Admin id not found");
    const result = await ActorPaymentService.generateMemberShipBilling(
      userId,
      req.body,
    );
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Unpaid payment collect successfully",
      data: result,
    });
  },
);
const rejectActorPayment = catchAsync(
  async (req: Request & { user?: any }, res: Response) => {
    const userId = req.user.data?._id;
    if (!userId) throw new AppError(403, "Unauthorized.Admin id not found");

    const notifyPaymentId = req.params.id as string;
    if (!notifyPaymentId)
      throw new AppError(400, "Notify actor id is required");

    const result = await ActorPaymentService.rejectActorPayment({
      userId: new Types.ObjectId(userId),
      notifyPaymentId: new Types.ObjectId(notifyPaymentId),
      message: req.body?.message,
    });
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Payment reject successfully",
      data: result,
    });
  },
);

export const ActorPaymentController = {
  actorPaymentInfo,
  notifyActorForPayment,
  fetchNotifyPayments,
  paymentSubmitted,
  fetchActorPayments,
  verifyActorPayment,
  getPaymentDashboardStats,
  getMergedPayments,
  recordActorPayment,
  yearlyActorPaymentStats,
  actorPaymentHistory,
  getPaymentReportCursor,
  actorUnpaidYearList,
  generateMemberShipBilling,
  getYearlyActorPaymentStatus,
  rejectActorPayment,
};
