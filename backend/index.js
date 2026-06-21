// import express from "express";
// import dotenv from "dotenv";
// import dbConnect from "./DB/dbConnect.js";
// import authRouter from "./rout/authUser.js";
// import messageRouter from "./rout/messageRout.js";
// import userRouter from "./rout/userRout.js";
// import cookieParser from "cookie-parser";
// import path from "path";

// import { app, server } from "./Socket/socket.js";

// const __dirname = path.resolve();

// dotenv.config();

// // Middlewares
// app.use(express.json());
// app.use(cookieParser());

// // API Routes
// app.use("/api/auth", authRouter);
// app.use("/api/message", messageRouter);
// app.use("/api/user", userRouter);

// // Static frontend (React build)
// app.use(express.static(path.join(__dirname, "frontend", "dist")));

// // ✅ FIXED: Catch-all route (NO "*")
// app.use((req, res) => {
//   res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
// });

// // Server start
// const PORT = process.env.PORT || 3000;

// server.listen(PORT, () => {
//   dbConnect();
//   console.log(`Working at ${PORT}`);
// });

import express from "express";
import dotenv from "dotenv";
import dbConnect from "./DB/dbConnect.js";
import authRouter from "./rout/authUser.js";
import messageRouter from "./rout/messageRout.js";
import userRouter from "./rout/userRout.js";
import cookieParser from "cookie-parser";
import path from "path";
import statusRoute from "./rout/statusRoute.js";

import { app, server } from "./Socket/socket.js";
import cors from "cors";

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieParser());
const __dirname = path.resolve();

dotenv.config();

// 🔹 Middlewares
// 🔹 Middlewares
app.use(express.json());
app.use(cookieParser());

app.use("/uploads", express.static("uploads"));

// 🔹 API Routes
app.use("/api/auth", authRouter);
app.use("/api/message", messageRouter);
app.use("/api/user", userRouter);
app.use("/api/status", statusRoute);


// ✅ 🔥 Serve frontend ONLY in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../my-app/dist")));

app.get("*", (req, res) => {
  res.sendFile(
    path.join(__dirname, "../my-app/dist/index.html")
  );
});
}


// 🔹 Server start
const PORT = process.env.PORT || 5002;

server.listen(PORT, () => {
  dbConnect();
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});