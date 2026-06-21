// import jwt from 'jsonwebtoken'
// import User from '../Models/userModels.js'

// const isLogin = (req, res, next) => {
//     try {
//         const token = req.cookies.jwt
//         if (!token) return res.status(500).send({ success: false, message: "User Unauthorize" });
//         const decode = jwt.verify(token,process.env.JWT_SECRET);
//         if(!decode)  return res.status(500).send({success:false, message:"User Unauthorize -Invalid Token"})
//         const user = User.findById(decode.userId).select("-password");
//         if(!user) return res.status(500).send({success:false, message:"User not found"})
//         req.user = user,
//         next()
//     } catch (error) {
//         console.log(`error in isLogin middleware ${error.message}`);
//         res.status(500).send({
//             success: false,
//             message: error
//         })
//     }
// }

// export default isLogin

// import jwt from "jsonwebtoken";
// import User from "../Models/userModels.js";

// const isLogin = async (req, res, next) => {
//   try {
//     const token = req.cookies.jwt;

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "No Token",
//       });
//     }

//     const decode = jwt.verify(token, process.env.JWT_SECRET);

//     const user = await User.findById(decode.userId).select("-password");

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     // IMPORTANT
//     req.user = user;
// console.log("REQ USER:", req.user);
//     next();

//   } catch (error) {
//     console.log(error);

//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// export default isLogin;

import jwt from "jsonwebtoken";
import User from "../Models/userModels.js";

const isLogin = async (req, res, next) => {
  try {

    const token = req.cookies.jwt;

    if (!token) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized - No Token",
      });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    if (!decode) {
      return res.status(401).send({
        success: false,
        message: "Invalid Token",
      });
    }

    const user = await User.findById(decode.userId).select("-password");

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    req.user = user;

    next();

  } catch (error) {

    console.log("isLogin error:", error.message);

    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

export default isLogin;