// import axios from "axios";
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import { useAuth } from "../context/AuthContext";

// const Register = () => {
//   const navigate = useNavigate();
//   //   const { setAuthUser } = useAuth();
//   const [loading, setLoading] = useState(false);
//   const [inputData, setInputData] = useState({});

//   const handelInput = (e) => {
//     setInputData({
//       ...inputData,
//       [e.target.id]: e.target.value,
//     });
//   };
//   console.log(inputData);
//   const selectGender = (selectGender) => {
//     setInputData((prev) => ({
//       ...prev,
//       gender: selectGender === inputData.gender ? "" : selectGender,
//     }));
//   };

//   const handelSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     if (inputData.password !== inputData.confpassword) {
//       setLoading(false);
//       return toast.error("Password Dosen't match");
//     }
//     try {
//       const register = await axios.post(`/api/auth/register`, inputData);
//       const data = register.data;
//       if (data.success === false) {
//         setLoading(false);
//         toast.error(data.message);
//         console.log(data.message);
//       }
//       toast.success(data?.message);
//       localStorage.setItem("chatapp", JSON.stringify(data));
//       //   setAuthUser(data);
//       setLoading(false);
//       navigate("/login");
//     } catch (error) {
//       setLoading(false);
//       console.log(error);
//       toast.error(error?.response?.data?.message);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center mix-w-full mx-auto">
//       <div
//         className="w-full p-6 rounded-lg shadow-lg
//           bg-gray-400 bg-clip-padding
//            backderop-filter backdrop-blur-lg bg-opacity-0"
//       >
//         <h1 className="text-3xl font-bold text-center text-gray-300">
//           Register
//           <span className="text-gray-950"> Chatters </span>
//         </h1>
//         <form onSubmit={handelSubmit} className="flex flex-col text-black">
//           <div>
//             <label className="label p-2">
//               <span className="font-bold text-gray-950 text-xl label-text">
//                 fullname :
//               </span>
//             </label>
//             <input
//               id="fullname"
//               type="text"
//               onChange={handelInput}
//               placeholder="Enter Full Name"
//               required
//               className="w-full input input-bordered h-10"
//             />
//           </div>
//           <div>
//             <label className="label p-2">
//               <span className="font-bold text-gray-950 text-xl label-text">
//                 username :
//               </span>
//             </label>
//             <input
//               id="username"
//               type="text"
//               onChange={handelInput}
//               placeholder="Enter UserName"
//               required
//               className="w-full input input-bordered h-10"
//             />
//           </div>
//           <div>
//             <label className="label p-2">
//               <span className="font-bold text-gray-950 text-xl label-text">
//                 Email :
//               </span>
//             </label>
//             <input
//               id="email"
//               type="email"
//               onChange={handelInput}
//               placeholder="Enter email"
//               required
//               className="w-full input input-bordered h-10"
//             />
//           </div>
//           <div>
//             <label className="label p-2">
//               <span className="font-bold text-gray-950 text-xl label-text">
//                 Password :
//               </span>
//             </label>
//             <input
//               id="password"
//               type="password"
//               onChange={handelInput}
//               placeholder="Enter password"
//               required
//               className="w-full input input-bordered h-10"
//             />
//           </div>
//           <div>
//             <label className="label p-2">
//               <span className="font-bold text-gray-950 text-xl label-text">
//                 Conf.Password :
//               </span>
//             </label>
//             <input
//               id="confpassword"
//               type="text"
//               onChange={handelInput}
//               placeholder="Enter Confirm password"
//               required
//               className="w-full input input-bordered h-10"
//             />
//           </div>

//           <div id="gender" className="flex gap-2">
//             <label className="cursor-pointer label flex gap-2">
//               <span className="label-text font-semibold text-gray-950">
//                 male
//               </span>
//               <input
//                 onChange={() => selectGender("male")}
//                 checked={inputData.gender === "male"}
//                 type="checkbox"
//                 className="checkbox checkbox-info"
//               />
//             </label>
//             <label className="cursor-pointer label flex gap-2">
//               <span className="label-text font-semibold text-gray-950">
//                 female
//               </span>
//               <input
//                 checked={inputData.gender === "female"}
//                 onChange={() => selectGender("female")}
//                 type="checkbox"
//                 className="checkbox checkbox-info"
//               />
//             </label>
//           </div>

//           <button
//             type="submit"
//             className="mt-4 self-center 
//                             w-auto px-2 py-1 bg-gray-950 
//                             text-lg hover:bg-gray-900 
//                             text-white rounded-lg hover: scale-105"
//           >
//             {loading ? "loading.." : "Register"}
//           </button>
//         </form>

//         <div className="pt-2">
//           <p
//             className="text-sm font-semibold
//                          text-gray-800"
//           >
//             Dont have an Acount ?{" "}
//             <Link to={"/login"}>
//               <span
//                 className="text-gray-950 
//                             font-bold underline cursor-pointer
//                              hover:text-green-950"
//               >
//                 Login Now!!
//               </span>
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;


// import axios from "axios";
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import { FaEye, FaEyeSlash } from "react-icons/fa";

// const Register = () => {
//   const navigate = useNavigate();

//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [profilePreview, setProfilePreview] = useState(null);

//   const [inputData, setInputData] = useState({
//     fullname: "",
//     username: "",
//     email: "",
//     password: "",
//     confpassword: "",
//     gender: "",
//     profilePic: null,
//   });

//   // 🔹 Handle Input
//   const handleInput = (e) => {
//     const { id, value } = e.target;
//     setInputData((prev) => ({
//       ...prev,
//       [id]: value,
//     }));
//   };

//   // 🔹 Password Strength
//   const getPasswordStrength = () => {
//     const pass = inputData.password;
//     if (pass.length < 6) return "Weak";
//     if (pass.match(/[A-Z]/) && pass.match(/[0-9]/) && pass.length >= 8)
//       return "Strong";
//     return "Medium";
//   };

//   // 🔹 Profile Image Upload
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setInputData((prev) => ({
//       ...prev,
//       profilePic: file,
//     }));

//     setProfilePreview(URL.createObjectURL(file));
//   };

//   // 🔹 Submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (inputData.password !== inputData.confpassword) {
//       return toast.error("Passwords do not match");
//     }

//     if (!inputData.gender) {
//       return toast.error("Please select gender");
//     }

//     try {
//       setLoading(true);

//       const formData = new FormData();
//       Object.keys(inputData).forEach((key) => {
//         formData.append(key, inputData[key]);
//       });

//       const { data } = await axios.post(
//         "/api/auth/register",
//         formData,
//         { headers: { "Content-Type": "multipart/form-data" } }
//       );

//       if (!data.success) {
//         return toast.error(data.message);
//       }

//       toast.success("Account Created Successfully 🚀");
//       navigate("/login");

//     } catch (error) {
//       toast.error(error?.response?.data?.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const strength = getPasswordStrength();

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">

//       <div className="w-full max-w-md p-8 rounded-3xl shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20">

//         <h1 className="text-3xl font-bold text-center text-white mb-6">
//           Create Account
//         </h1>

//         <form onSubmit={handleSubmit} className="flex flex-col gap-4">

//           <input id="fullname" type="text" placeholder="Full Name"
//             onChange={handleInput} required className="input-style" />

//           <input id="username" type="text" placeholder="Username"
//             onChange={handleInput} required className="input-style" />

//           <input id="email" type="email" placeholder="Email"
//             onChange={handleInput} required className="input-style" />

//           {/* Password */}
//           <div className="relative">
//             <input
//               id="password"
//               type={showPassword ? "text" : "password"}
//               placeholder="Password"
//               onChange={handleInput}
//               required
//               className="input-style pr-10"
//             />
//             <span
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-3 text-white cursor-pointer"
//             >
//               {showPassword ? <FaEyeSlash /> : <FaEye />}
//             </span>
//           </div>

//           {/* Password Strength */}
//           <div className="text-sm font-semibold">
//             Strength:
//             <span className={
//               strength === "Weak"
//                 ? "text-red-500"
//                 : strength === "Medium"
//                 ? "text-yellow-400"
//                 : "text-green-400"
//             }>
//               {" "} {strength}
//             </span>
//           </div>

//           <input
//             id="confpassword"
//             type="password"
//             placeholder="Confirm Password"
//             onChange={handleInput}
//             required
//             className="input-style"
//           />

//           {/* Gender */}
//           <div className="flex gap-6 text-white">
//             <label className="flex gap-2">
//               <input type="radio" name="gender" value="male"
//                 onChange={handleInput} />
//               Male
//             </label>
//             <label className="flex gap-2">
//               <input type="radio" name="gender" value="female"
//                 onChange={handleInput} />
//               Female
//             </label>
//           </div>

//           {/* Profile Upload */}
//           <div className="flex flex-col items-center gap-2">
//             {profilePreview && (
//               <img
//                 src={profilePreview}
//                 alt="Preview"
//                 className="w-20 h-20 rounded-full object-cover border-2 border-blue-500"
//               />
//             )}
//             <input type="file" accept="image/*"
//               onChange={handleImageUpload}
//               className="text-white text-sm" />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="mt-4 bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white py-2 rounded-xl font-semibold shadow-lg hover:scale-105 disabled:opacity-50"
//           >
//             {loading ? "Creating..." : "Register"}
//           </button>
//         </form>

//         <p className="text-sm text-gray-300 mt-4 text-center">
//           Already have an account?{" "}
//           <Link to="/login" className="text-blue-400 font-semibold hover:underline">
//             Login
//           </Link>
//         </p>
//       </div>

//       <style>{`
//         .input-style {
//           padding: 10px;
//           border-radius: 10px;
//           border: 1px solid rgba(255,255,255,0.2);
//           background: rgba(255,255,255,0.1);
//           color: white;
//           outline: none;
//           transition: 0.3s;
//         }
//         .input-style:focus {
//           border-color: #3b82f6;
//           box-shadow: 0 0 10px #3b82f6;
//         }
//       `}</style>

//     </div>
//   );
// };

// export default Register;


// import axios from "axios";
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import { FaEye, FaEyeSlash } from "react-icons/fa";

// const Register = () => {
//   const navigate = useNavigate();

//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [profilePreview, setProfilePreview] = useState(null);

//   const [inputData, setInputData] = useState({
//     fullname: "",
//     username: "",
//     email: "",
//     password: "",
//     confpassword: "",
//     gender: "",
//     profilePic: null,
//   });

//   // ✅ Handle Input (FIXED)
//   const handleInput = (e) => {
//     const { name, value } = e.target;
//     setInputData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // 🔹 Password Strength
//   const getPasswordStrength = () => {
//     const pass = inputData.password;
//     if (pass.length < 6) return "Weak";
//     if (pass.match(/[A-Z]/) && pass.match(/[0-9]/) && pass.length >= 8)
//       return "Strong";
//     return "Medium";
//   };

//   // 🔹 Profile Image Upload
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setInputData((prev) => ({
//       ...prev,
//       profilePic: file,
//     }));

//     setProfilePreview(URL.createObjectURL(file));
//   };

//   // 🔹 Submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (inputData.password !== inputData.confpassword) {
//       return toast.error("Passwords do not match");
//     }

//     if (!inputData.gender) {
//       return toast.error("Please select gender");
//     }

//     try {
//       setLoading(true);

//       const formData = new FormData();
//       Object.keys(inputData).forEach((key) => {
//         formData.append(key, inputData[key]);
//       });

//       const { data } = await axios.post(
//         "/api/auth/register",
//         formData,
//         { headers: { "Content-Type": "multipart/form-data" } }
//       );

//       if (!data.success) {
//         return toast.error(data.message);
//       }

//       toast.success("Account Created Successfully 🚀");
//       navigate("/login");

//     } catch (error) {
//       toast.error(error?.response?.data?.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const strength = getPasswordStrength();

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">

//       <div className="w-full max-w-md p-8 rounded-3xl shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20">

//         <h1 className="text-3xl font-bold text-center text-white mb-6">
//           Create Account
//         </h1>

//         <form onSubmit={handleSubmit} className="flex flex-col gap-4">

//           <input name="fullname" type="text" placeholder="Full Name"
//             onChange={handleInput} required className="input-style" />

//           <input name="username" type="text" placeholder="Username"
//             onChange={handleInput} required className="input-style" />

//           <input name="email" type="email" placeholder="Email"
//             onChange={handleInput} required className="input-style" />

//           {/* Password */}
//           <div className="relative">
//             <input
//               name="password"
//               type={showPassword ? "text" : "password"}
//               placeholder="Password"
//               onChange={handleInput}
//               required
//               className="input-style pr-10"
//             />
//             <span
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-3 text-white cursor-pointer"
//             >
//               {showPassword ? <FaEyeSlash /> : <FaEye />}
//             </span>
//           </div>

//           {/* Password Strength */}
//           <div className="text-sm font-semibold">
//             Strength:
//             <span className={
//               strength === "Weak"
//                 ? "text-red-500"
//                 : strength === "Medium"
//                 ? "text-yellow-400"
//                 : "text-green-400"
//             }>
//               {" "} {strength}
//             </span>
//           </div>

//           <input
//             name="confpassword"
//             type="password"
//             placeholder="Confirm Password"
//             onChange={handleInput}
//             required
//             className="input-style"
//           />

//           {/* ✅ Gender FIXED */}
//           <div className="flex gap-6 text-white">
//             <label className="flex gap-2">
//               <input
//                 type="radio"
//                 name="gender"
//                 value="male"
//                 checked={inputData.gender === "male"}
//                 onChange={handleInput}
//               />
//               Male
//             </label>

//             <label className="flex gap-2">
//               <input
//                 type="radio"
//                 name="gender"
//                 value="female"
//                 checked={inputData.gender === "female"}
//                 onChange={handleInput}
//               />
//               Female
//             </label>
//           </div>

//           {/* Profile Upload */}
//           <div className="flex flex-col items-center gap-2">
//             {profilePreview && (
//               <img
//                 src={profilePreview}
//                 alt="Preview"
//                 className="w-20 h-20 rounded-full object-cover border-2 border-blue-500"
//               />
//             )}
//             <input type="file" accept="image/*"
//               onChange={handleImageUpload}
//               className="text-white text-sm" />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="mt-4 bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white py-2 rounded-xl font-semibold shadow-lg hover:scale-105 disabled:opacity-50"
//           >
//             {loading ? "Creating..." : "Register"}
//           </button>
//         </form>

//         <p className="text-sm text-gray-300 mt-4 text-center">
//           Already have an account?{" "}
//           <Link to="/login" className="text-blue-400 font-semibold hover:underline">
//             Login
//           </Link>
//         </p>
//       </div>

//       <style>{`
//         .input-style {
//           padding: 10px;
//           border-radius: 10px;
//           border: 1px solid rgba(255,255,255,0.2);
//           background: rgba(255,255,255,0.1);
//           color: white;
//           outline: none;
//           transition: 0.3s;
//         }
//         .input-style:focus {
//           border-color: #3b82f6;
//           box-shadow: 0 0 10px #3b82f6;
//         }
//       `}</style>

//     </div>
//   );
// };

// export default Register;


import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [profilePreview, setProfilePreview] = useState(null);

  const [inputData, setInputData] = useState({
    fullname: "",
    username: "",
    email: "",
    password: "",
    confpassword: "",
    gender: "",
    profilePic: null,
  });

  // ✅ Handle Input
  const handleInput = (e) => {
    const { name, value } = e.target;
    setInputData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ Password Strength
  const getPasswordStrength = () => {
    const pass = inputData.password;
    if (pass.length < 6) return "Weak";
    if (pass.match(/[A-Z]/) && pass.match(/[0-9]/) && pass.length >= 8)
      return "Strong";
    return "Medium";
  };

  // ✅ Image Upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setInputData((prev) => ({
      ...prev,
      profilePic: file,
    }));

    setProfilePreview(URL.createObjectURL(file));
  };

  // ✅ Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (inputData.password !== inputData.confpassword) {
      return toast.error("Passwords do not match");
    }

    if (!inputData.gender) {
      return toast.error("Please select gender");
    }

    try {
      setLoading(true);

      const formData = new FormData();
      Object.keys(inputData).forEach((key) => {
        formData.append(key, inputData[key]);
      });

      // ✅ FIXED API URL
      const { data } = await axios.post(
        "http://localhost:5002/api/auth/register",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (!data.success) {
        return toast.error(data.message);
      }

      toast.success("Account Created Successfully 🚀");
      navigate("/login");

    } catch (error) {
      console.error(error);
      console.log(error.response);
toast.error(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const strength = getPasswordStrength();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">

      <div className="w-full max-w-md p-8 rounded-3xl shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20">

        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            name="fullname"
            type="text"
            placeholder="Full Name"
            onChange={handleInput}
            required
            className="input-style"
          />

          <input
            name="username"
            type="text"
            placeholder="Username"
            onChange={handleInput}
            required
            className="input-style"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleInput}
            required
            className="input-style"
          />

          {/* Password */}
          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              onChange={handleInput}
              required
              className="input-style pr-10"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-white cursor-pointer"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Strength */}
          <div className="text-sm font-semibold">
            Strength:
            <span
              className={
                strength === "Weak"
                  ? "text-red-500"
                  : strength === "Medium"
                  ? "text-yellow-400"
                  : "text-green-400"
              }
            >
              {" "}{strength}
            </span>
          </div>

          <input
            name="confpassword"
            type="password"
            placeholder="Confirm Password"
            onChange={handleInput}
            required
            className="input-style"
          />

          {/* Gender */}
          <div className="flex gap-6 text-white">
            <label className="flex gap-2">
              <input
                type="radio"
                name="gender"
                value="male"
                checked={inputData.gender === "male"}
                onChange={handleInput}
              />
              Male
            </label>

            <label className="flex gap-2">
              <input
                type="radio"
                name="gender"
                value="female"
                checked={inputData.gender === "female"}
                onChange={handleInput}
              />
              Female
            </label>
          </div>

          {/* Profile Upload */}
          <div className="flex flex-col items-center gap-2">
            {profilePreview && (
              <img
                src={profilePreview}
                alt="Preview"
                className="w-20 h-20 rounded-full object-cover border-2 border-blue-500"
              />
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="text-white text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold shadow-lg hover:scale-105 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Register"}
          </button>
        </form>

        <p className="text-sm text-gray-300 mt-4 text-center">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-400 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>

      <style>{`
        .input-style {
          padding: 10px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.2);
          background: rgba(255,255,255,0.1);
          color: white;
          outline: none;
          transition: 0.3s;
        }
        .input-style:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 10px #3b82f6;
        }
      `}</style>

    </div>
  );
};

export default Register;