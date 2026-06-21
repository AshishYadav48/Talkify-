// import User from "../Models/userModels.js";
// import bcryptjs from 'bcryptjs'
// import jwtToken from '../utils/jwtwebToken.js'

// export const userRegister = async (req, res) => {
//     try {
//         const { fullname, username, email, gender, password, profilepic } = req.body;
//         console.log(req.body);
//         const user = await User.findOne({ username, email });
//         if (user) return res.status(500).send({ success: false, message: " UserName or Email Alredy Exist " });
//         const hashPassword = bcryptjs.hashSync(password, 10);
//         const profileBoy = profilepic || `https://avatar.iran.liara.run/public/boy?username=${username}`;
//         const profileGirl = profilepic || `https://avatar.iran.liara.run/public/girl?username=${username}`;

//         const newUser = new User({
//             fullname,
//             username,
//             email,
//             password: hashPassword,
//             gender,
//             profilepic: gender === "male" ? profileBoy : profileGirl
//         })

//         if (newUser) {
//             await newUser.save();
//             jwtToken(newUser._id, res)
//         } else {
//             res.status(500).send({ success: false, message: "Inavlid User Data" })
//         }

//         res.status(201).send({
//             _id: newUser._id,
//             fullname: newUser.fullname,
//             username: newUser.username,
//             profilepic: newUser.profilepic,
//             email: newUser.email,
//         })
//     } catch (error) {
//         res.status(500).send({
//             success: false,
//             message: error
//         })
//         console.log(error);
//     }
// }

// export const userLogin = async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         const user = await User.findOne({ email })
//         if (!user) return res.status(500).send({ success: false, message: "Email Dosen't Exist Register" })
//         const comparePasss = bcryptjs.compareSync(password, user.password || "");
//         if (!comparePasss) return res.status(500).send({ success: false, message: "Email Or Password dosen't Matching" })
        
//         jwtToken(user._id, res);

//         res.status(200).send({
//             _id: user._id,
//             fullname: user.fullname,
//             username: user.username,
//             profilepic: user.profilepic,
//             email:user.email,
//             message: "Succesfully LogIn"
//         })

//     } catch (error) {
//         res.status(500).send({
//             success: false,
//             message: error
//         })
//         console.log(error);
//     }
// }


// export const userLogOut=async(req,res)=>{
    
//     try {
//         res.cookie("jwt",'',{
//             maxAge:0
//         })
//         res.status(200).send({success:true ,message:"User LogOut"})

//     } catch (error) {
//         res.status(500).send({
//             success: false,
//             message: error
//         })
//         console.log(error);
//     }
// }


// import User from "../Models/userModels.js";
// import bcryptjs from "bcryptjs";
// import jwtToken from "../utils/jwtwebToken.js";

// // 🔥 REGISTER
// export const userRegister = async (req, res) => {
//   try {
//     const { fullname, username, email, gender, password } = req.body;
//     const profilePic = req.body.profilePic;

//     console.log("REGISTER DATA:", req.body);

//     // ✅ Check existing user
//     const existingUser = await User.findOne({
//       $or: [{ email }, { username }],
//     });

//     if (existingUser) {
//       return res.status(400).send({
//         success: false,
//         message: "Username or Email already exists",
//       });
//     }

//     // ✅ Hash password
//     const hashPassword = bcryptjs.hashSync(password, 10);

//     // ✅ Default profile image
//     const profileBoy =
//       profilePic ||
//       `https://avatar.iran.liara.run/public/boy?username=${username}`;

//     const profileGirl =
//       profilePic ||
//       `https://avatar.iran.liara.run/public/girl?username=${username}`;

//     // ✅ Create user
//     const newUser = new User({
//       fullname,
//       username,
//       email,
//       password: hashPassword,
//       gender,
//       profilepic: gender === "male" ? profileBoy : profileGirl,
//     });

//     await newUser.save();

//     // ✅ Generate token
//     jwtToken(newUser._id, res);

//     // ✅ Response
//     res.status(201).send({
//       success: true,
//       _id: newUser._id,
//       fullname: newUser.fullname,
//       username: newUser.username,
//       profilepic: newUser.profilepic,
//       email: newUser.email,
//     });
//   } catch (error) {
//     console.log("REGISTER ERROR:", error);

//     res.status(500).send({
//       success: false,
//       message: error.message || "Server Error",
//     });
//   }
// };

// // 🔥 LOGIN
// export const userLogin = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });

//     if (!user) {
//       return res.status(400).send({
//         success: false,
//         message: "Email doesn't exist",
//       });
//     }

//     const isMatch = bcryptjs.compareSync(password, user.password || "");

//     if (!isMatch) {
//       return res.status(400).send({
//         success: false,
//         message: "Invalid email or password",
//       });
//     }

//     jwtToken(user._id, res);

//     res.status(200).send({
//       success: true,
//       _id: user._id,
//       fullname: user.fullname,
//       username: user.username,
//       profilepic: user.profilepic,
//       email: user.email,
//       message: "Successfully logged in",
//     });
//   } catch (error) {
//     console.log("LOGIN ERROR:", error);

//     res.status(500).send({
//       success: false,
//       message: error.message || "Server Error",
//     });
//   }
// };

// // 🔥 LOGOUT
// export const userLogOut = async (req, res) => {
//   try {
//     res.cookie("jwt", "", {
//       maxAge: 0,
//     });

//     res.status(200).send({
//       success: true,
//       message: "User logged out",
//     });
//   } catch (error) {
//     console.log("LOGOUT ERROR:", error);

//     res.status(500).send({
//       success: false,
//       message: error.message || "Server Error",
//     });
//   }
// };


import User from "../Models/userModels.js";
import bcryptjs from "bcryptjs";
import jwtToken from "../utils/jwtwebToken.js";


// 🔥 REGISTER
export const userRegister = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

   const { fullname, username, email, gender, password, confpassword } = req.body || {};
     console.log("STEP 1");
if(password !== confpassword){
  return res.status(400).send({
    success:false,
    message:"Passwords do not match"
  });
}
console.log("STEP 2");
// ✅ Handle image (from multer)
let profilePic = "";

if (req.file) {
  profilePic = req.file.filename;
}

console.log("PROFILE PIC:", profilePic);
console.log("STEP 3");
    // ✅ Validate fields
    if (!fullname || !username || !email || !password || !gender) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    // ✅ Check existing user
    console.log("STEP 3.5");
   let existingUser;

try {
  existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  console.log("QUERY SUCCESS");
} catch (err) {
  console.log("QUERY ERROR:", err);
}

console.log("AFTER QUERY");
console.log("STEP 4");
   console.log("EXISTING USER:", existingUser);

if (existingUser) {
  return res.status(400).send({
    success: false,
    message: "Username or Email already exists",
  });
}

    // ✅ Hash password
    const hashPassword = bcryptjs.hashSync(password, 10);

    // ✅ Default profile images
   // ✅ Default profile images
const profileBoy = profilePic
  ? `/uploads/${profilePic}`
  : `https://avatar.iran.liara.run/public/boy?username=${username}`;

const profileGirl = profilePic
  ? `/uploads/${profilePic}`
  : `https://avatar.iran.liara.run/public/girl?username=${username}`;
    // ✅ Create user
   // ✅ Create user
   console.log("CREATING USER");
const newUser = new User({
  
  fullname,
  username,
  email,
  password: hashPassword,
  gender,
  profilepic: gender === "male" ? profileBoy : profileGirl,
});
console.log("USER OBJECT CREATED");

console.log("NEW USER:", newUser);
console.log("STEP 4", newUser);
try {
  await newUser.save();
  console.log("USER SAVED");
} catch (err) {
  console.log("SAVE ERROR:", err);
}
console.log("STEP 5");
console.log("USER SAVED");

    // ✅ Generate JWT token
    console.log("STEP 7");

jwtToken(newUser._id, res);

console.log("STEP 8");

    // ✅ Response
    res.status(201).send({
      success: true,
      message: "User registered successfully",
      _id: newUser._id,
      fullname: newUser.fullname,
      username: newUser.username,
      profilepic: newUser.profilepic,
      email: newUser.email,
    });

  } catch (error) {
    console.log("REGISTER ERROR:", error);

    res.status(500).send({
      success: false,
      message: error.message || "Server Error",
    });
  }
};


// 🔥 LOGIN
export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).send({
        success: false,
        message: "Email doesn't exist",
      });
    }

    // ✅ Compare password
    const isMatch = bcryptjs.compareSync(password, user.password || "");

    if (!isMatch) {
      return res.status(400).send({
        success: false,
        message: "Invalid email or password",
      });
    }

    // ✅ Generate token
    jwtToken(user._id, res);

    res.status(200).send({
      success: true,
      message: "Successfully logged in",
      _id: user._id,
      fullname: user.fullname,
      username: user.username,
      profilepic: user.profilepic,
      email: user.email,
    });

  } catch (error) {
    console.log("LOGIN ERROR:", error);

    res.status(500).send({
      success: false,
      message: error.message || "Server Error",
    });
  }
};


// 🔥 LOGOUT
export const userLogOut = async (req, res) => {
  try {
    res.cookie("jwt", "", {
      maxAge: 0,
    });

    res.status(200).send({
      success: true,
      message: "User logged out",
    });

  } catch (error) {
    console.log("LOGOUT ERROR:", error);

    res.status(500).send({
      success: false,
      message: error.message || "Server Error",
    });
  }
};