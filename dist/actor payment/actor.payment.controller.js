"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActorPaymentController = void 0;
const catchAsync_1 = __importDefault(require("../shared/catchAsync"));
const actor_payment_services_1 = require("./actor.payment.services");
const sendResponse_1 = __importDefault(require("../shared/sendResponse"));
const error_1 = require("../middleware/error");
const mongoose_1 = require("mongoose");
const actorPaymentInfo = (0, catchAsync_1.default)(async (req, res, next) => {
    const id = req.query.id;
    const search = req.query.search;
    const alive = req.query.alive;
    const limit = parseInt(req.query.limit) || 20;
    const page = parseInt(req.query.page) || 1;
    const sortBy = req.query.sortBy || "createdAt";
    const sortWith = req.query.sortWith === "asc" ? 1 : -1;
    const year = parseInt(req.query.year);
    const status = req.query.status || "pending";
    const result = await actor_payment_services_1.ActorPaymentService.actorPaymentInfo(id, search, limit, sortBy, sortWith, alive, year, status, page);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Actor get successfully",
        data: result,
    });
});
const notifyActorForPayment = (0, catchAsync_1.default)(async (req, res, next) => {
    const payload = req.body;
    const result = await actor_payment_services_1.ActorPaymentService.notifyActorForPayment(payload);
    (0, sendResponse_1.default)(res, {
        statusCode: 201,
        success: true,
        message: "Notify payment successfully",
        data: result,
    });
});
const fetchNotifyPayments = (0, catchAsync_1.default)(async (req, res, next) => {
    const idNo = req.query.uid;
    const result = await actor_payment_services_1.ActorPaymentService.fetchNotifyPayments(idNo);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Fetch Notify payment successfully",
        data: result,
    });
});
const paymentSubmitted = (0, catchAsync_1.default)(async (req, res, next) => {
    const { notifyPaymentId, senderNumber, transactionId, type, year, amount, method, bankName, accountNo, date, } = req.body;
    const actorId = req.user.data._id;
    const idNo = req.body.uid;
    const result = await actor_payment_services_1.ActorPaymentService.paymentSubmitted({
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
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Payment submitted successfully",
        data: result,
    });
});
const fetchActorPayments = (0, catchAsync_1.default)(async (req, res, next) => {
    const idNo = req.query.uid;
    const result = await actor_payment_services_1.ActorPaymentService.fetchActorPayments(idNo);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Fetch Notify payment successfully",
        data: result,
    });
});
const verifyActorPayment = (0, catchAsync_1.default)(async (req, res, next) => {
    const { notifyPayment } = req.body;
    const result = await actor_payment_services_1.ActorPaymentService.verifyActorPayment(notifyPayment);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Payment verify successfully",
        data: result,
    });
});
const getPaymentDashboardStats = (0, catchAsync_1.default)(async (req, res, next) => {
    const { year } = req.query;
    const yearlyFee = parseInt(req.query.yearlyFee);
    const result = await actor_payment_services_1.ActorPaymentService.getPaymentDashboardStats({
        year: Number(year),
        yearlyFee,
    });
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Payment stats get successfully",
        data: result,
    });
});
const getMergedPayments = (0, catchAsync_1.default)(async (req, res) => {
    const id = req.query.id;
    const search = req.query.search;
    const limit = parseInt(req.query.limit) || 20;
    const page = parseInt(req.query.page) || 1;
    const sortBy = req.query.sortBy || "createdAt";
    const sortOrder = req.query.sortWith === "asc" ? 1 : -1;
    const year = req.query.year ? Number(req.query.year) : undefined;
    const filter = req.query.filter;
    const skip = (page - 1) * limit;
    const result = await actor_payment_services_1.ActorPaymentService.getMergedPaymentsFromDB({
        search,
        limit,
        page,
        skip,
        sortBy,
        sortOrder,
        filter,
        year,
    });
    (0, sendResponse_1.default)(res, {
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
const yearlyActorPaymentStats = (0, catchAsync_1.default)(async (req, res) => {
    const id = req.query.id;
    const search = req.query.search;
    const limit = parseInt(req.query.limit) || 20;
    const page = parseInt(req.query.page) || 1;
    const sortBy = req.query.sortBy || "createdAt";
    const sortOrder = req.query.sortWith === "asc" ? 1 : -1;
    const year = req.query.year ? Number(req.query.year) : undefined;
    const filter = req.query.filter;
    const skip = (page - 1) * limit;
    const result = await actor_payment_services_1.ActorPaymentService.yearlyActorPaymentStats({
        search,
        limit,
        page,
        skip,
        sortBy,
        sortOrder,
        filter,
        year,
    });
    (0, sendResponse_1.default)(res, {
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
});
const recordActorPayment = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.data._id;
    const result = await actor_payment_services_1.ActorPaymentService.recordActorPayment(req.body, userId);
    (0, sendResponse_1.default)(res, {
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
});
const actorPaymentHistory = (0, catchAsync_1.default)(async (req, res) => {
    const id = req.query.id;
    const search = req.query.search;
    const limit = parseInt(req.query.limit) || 20;
    const page = parseInt(req.query.page) || 1;
    const sortBy = req.query.sortBy || "createdAt";
    const sortOrder = req.query.sortWith === "asc" ? 1 : -1;
    const year = req.query.year ? Number(req.query.year) : undefined;
    const filter = req.query.filter;
    const lifeTime = req.query.lifeTime === "true" ? true : false;
    const passedAway = req.query.passedAway === "true" ? true : false;
    const skip = (page - 1) * limit;
    const result = await actor_payment_services_1.ActorPaymentService.actorPaymentHistory({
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
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Payments stats successfully",
        data: result,
    });
});
const getYearlyActorPaymentStatus = (0, catchAsync_1.default)(async (req, res) => {
    const id = req.query.id;
    const search = req.query.search;
    const limit = parseInt(req.query.limit) || 20;
    const page = parseInt(req.query.page) || 1;
    const sortBy = req.query.sortBy || "createdAt";
    const sortOrder = req.query.sortWith === "asc" ? 1 : -1;
    const year = req.query.year ? Number(req.query.year) : undefined;
    const lifeTime = req.query.lifeTime === "true" ? true : false;
    const passedAway = req.query.passedAway === "true" ? true : false;
    const filter = req.query.filter;
    const skip = (page - 1) * limit;
    const result = await actor_payment_services_1.ActorPaymentService.getYearlyActorPaymentStatus({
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
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Payments stats successfully",
        data: result,
    });
});
const getPaymentReportCursor = (0, catchAsync_1.default)(async (req, res) => {
    const year = req.query.year;
    const status = req.query.status;
    const type = "membership";
    const result = await actor_payment_services_1.ActorPaymentService.getPaymentReportCursor({
        year: Number(year),
        status,
        type,
    });
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Payments report get successfully",
        data: result,
    });
});
const actorUnpaidYearList = (0, catchAsync_1.default)(async (req, res) => {
    const idNo = req.query.idNo;
    const result = await actor_payment_services_1.ActorPaymentService.actorUnpaidYearList(idNo);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Actor unpaid years get successfully",
        data: result,
    });
});
const generateMemberShipBilling = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.data?._id;
    if (!userId)
        throw new error_1.AppError(403, "Unauthorized.Admin id not found");
    const result = await actor_payment_services_1.ActorPaymentService.generateMemberShipBilling(userId, req.body);
    (0, sendResponse_1.default)(res, {
        statusCode: 201,
        success: true,
        message: "Unpaid payment collect successfully",
        data: result,
    });
});
const rejectActorPayment = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.data?._id;
    if (!userId)
        throw new error_1.AppError(403, "Unauthorized.Admin id not found");
    const notifyPaymentId = req.params.id;
    if (!notifyPaymentId)
        throw new error_1.AppError(400, "Notify actor id is required");
    const result = await actor_payment_services_1.ActorPaymentService.rejectActorPayment({
        userId: new mongoose_1.Types.ObjectId(userId),
        notifyPaymentId: new mongoose_1.Types.ObjectId(notifyPaymentId),
        message: req.body?.message,
    });
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        success: true,
        message: "Payment reject successfully",
        data: result,
    });
});
exports.ActorPaymentController = {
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
