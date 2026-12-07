
import express, { Request, Response } from "express";
import cors from "cors";
import globalErrorHandler from "./middleware/globalErrorHandler";

import actorRouter from "./actor/actor.router";
import adminRouter from "./admin/admin.router";
import notificationRouter from "./notification/notification.router";
import eventRouter from "./event/event.router";
import authRouter from "./auth/auth.router";
import devRouter from "./dev/router";
import mediaDirectoryRouter from "./mediaDirectory/mediaDirectory.router";
import galaryRouter from "./galary/galary.router";
import newsRouter from "./news/news.router";
import aboutRouter from "./about/about.router";
import bannerRouter from "./banner/banner.router";
import appointmentRouter from "./appointments/appointments.router";
import youtubeRouter from "./youtube/youtube.router";
import sponcerRouter from "./sponcer/sponcer.router";
import counterRouter from "./serialCounter/serialCounter.router";
import beAMemberRouter from "./beAMember/beAMember.router";
import siteManagementRouter from "./siteManagement/siteManagement.router";
import { VerifyLogin } from "./middleware/verifyLogin";
import { ContactRoutes } from "./contact/contact.router";
import { ActorPayment } from "./actor payment/actor.payment.router";
import { HelpDeskRouter } from "./onlineHelpDesk/onlineHelpDesk.router";
import { BeAMemberPaymentRouter } from "./payment/payment.router";
import { UserRouter } from "./user/user.router";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration
const allowedOrigins = [
  "https://actorsequitybd.com",
  "https://www.actorsequitybd.com",
  "http://localhost:3000",
  "https://actors-equity-seven.vercel.app",
  "https://actors-equity.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// API routes
app.use("/api/v1/actors", actorRouter);
app.use("/api/v1/admin", VerifyLogin, adminRouter);
app.use("/api/v1/notification", notificationRouter);
app.use("/api/v1/events", eventRouter);
app.use("/", devRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/media-directory", VerifyLogin, mediaDirectoryRouter);
app.use("/api/v1/galary", galaryRouter);
app.use("/api/v1/news", newsRouter);
app.use("/api/v1/about", aboutRouter);
app.use("/api/v1/users", UserRouter);
app.use("/api/v1/banner", bannerRouter);
app.use("/api/v1/appointment", appointmentRouter);
app.use("/api/v1/youtube", youtubeRouter);
app.use("/api/v1/sponcer", sponcerRouter);
app.use("/api/v1/counter", counterRouter);
app.use("/api/v1/be-a-member", beAMemberRouter);
app.use("/api/v1/site-management", siteManagementRouter);
app.use("/api/v1/contact", ContactRoutes);
app.use("/api/v1/actors-payments", ActorPayment);
app.use("/api/v1/help-desk", VerifyLogin, HelpDeskRouter);
app.use("/api/v1/be-a-member-payment", VerifyLogin, BeAMemberPaymentRouter);

// Test route
app.get("/", (req: Request, res: Response) => {
  res.send("Actors Equity API is running!");
});

// Error handler must be last
app.use(globalErrorHandler);

export default app;

