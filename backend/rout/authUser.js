// import express from "express";
// import {
//   userLogOut,
//   userLogin,
//   userRegister,
// } from "../routControlers/userroutControler.js";

// const router = express.Router();

// router.post("/register", userRegister);

// router.post("/login", userLogin);

// router.post("/logout", userLogOut);

// export default router;


// import express from "express";
// import multer from "multer";

// import {
//   userLogOut,
//   userLogin,
//   userRegister,
// } from "../routControlers/userroutControler.js";

// const router = express.Router();

// // ✅ MULTER CONFIG
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + "-" + file.originalname);
//   },
// });

// const upload = multer({ storage });

// // ✅ FIXED REGISTER ROUTE
// router.post("/register", upload.single("profilePic"), userRegister);

// // other routes
// router.post("/login", userLogin);
// router.post("/logout", userLogOut);

// export default router;

import express from "express";
import multer from "multer";

import {
  userLogOut,
  userLogin,
  userRegister,
} from "../routControlers/userroutControler.js";

const router = express.Router();

// ✅ MULTER CONFIG
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// ✅ File filter (optional but recommended)
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"), false);
  }
};

const upload = multer({ storage, fileFilter });

// ✅ REGISTER (with image upload)
router.post("/register", upload.single("profilePic"), userRegister);

// ✅ LOGIN
router.post("/login", userLogin);

// ✅ LOGOUT
router.post("/logout", userLogOut);

export default router;