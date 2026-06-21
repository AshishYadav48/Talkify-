import express from "express";
import multer from "multer";
import isLogin from "../middleware/isLogin.js";
import {
  uploadStatus,
  getStatus,
} from "../routControlers/statusController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post(
  "/upload",
  isLogin,
  upload.single("media"),
  uploadStatus
);

router.get("/", isLogin, getStatus);

export default router;