// import express from "express"
// import { getMessages, sendMessage } from "../routControlers/messageroutControler.js";
// import isLogin from "../middleware/isLogin.js";

// const router = express.Router();

// router.post('/send/:id',isLogin , sendMessage)

// router.get('/:id',isLogin , getMessages);

// export default router

import express from "express";
import isLogin from "../middleware/isLogin.js";

import {
  sendMessage,
  getMessages
} from "../routControlers/messageroutControler.js";

const router = express.Router();

router.get("/:id", isLogin, getMessages);

router.post("/send/:id", isLogin, sendMessage);

export default router;