// import express from 'express'
// import isLogin from '../middleware/isLogin.js'
// import { getCorrentChatters, getUserBySearch } from '../routControlers/userhandlerControler.js'
// const router = express.Router()

// router.get('/search',isLogin,getUserBySearch);

// router.get('/currentchatters',isLogin,getCorrentChatters)

// export default router


// import express from "express";
// import multer from "multer";

// import isLogin from "../middleware/isLogin.js";
// import {
//   getCorrentChatters,
//   getUserBySearch,
// } from "../routControlers/userhandlerControler.js";

// // 👇 ADD THIS IMPORT (IMPORTANT)
// import { userRegister } from "../routControlers/userroutControler.js";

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


// // ✅ REGISTER ROUTE (MOST IMPORTANT)
// router.post("/register", upload.single("profilePic"), userRegister);


// // existing routes
// router.get("/search", isLogin, getUserBySearch);
// router.get("/currentchatters", isLogin, getCorrentChatters);

// export default router;


import express from "express";
import isLogin from "../middleware/isLogin.js";

import {
  getCorrentChatters,
  getUserBySearch,
} from "../routControlers/userhandlerControler.js";

const router = express.Router();

// ✅ USER SEARCH
router.get("/search", isLogin, getUserBySearch);

// ✅ CURRENT CHATTERS
router.get("/currentchatters", isLogin, getCorrentChatters);

export default router;