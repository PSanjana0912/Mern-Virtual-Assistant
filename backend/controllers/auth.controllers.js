// import genToken from "../config/token.js"
// import User from "../models/user.model.js"
// import bcrypt from "bcryptjs"
// export const signUp=async (req,res)=>{
// try {
//     const {name,email,password}=req.body

//     const existEmail=await User.findOne({email})
//     if(existEmail){
//         return res.status(400).json({message:"email already exists !"})
//     }
//     if(password.length<6){
//         return res.status(400).json({message:"password must be at least 6 characters !"})
//     }

//     const hashedPassword=await bcrypt.hash(password,10)

//     const user=await User.create({
//         name,password:hashedPassword,email
//     })

//     const token=await genToken(user._id)

//     res.cookie("token",token,{
//         httpOnly:true,
//        maxAge:7*24*60*60*1000,
//        sameSite:"strict",
//        secure:false
//     })

//     return res.status(201).json(user)

// } catch (error) {
//        return res.status(500).json({message:`sign up error ${error}`})
// }
// }

// export const Login=async (req,res)=>{
// try {
//     const {email,password}=req.body

//     const user=await User.findOne({email})
//     if(!user){
//         return res.status(400).json({message:"email does not exists !"})
//     }
//    const isMatch=await bcrypt.compare(password,user.password)

//    if(!isMatch){
//    return res.status(400).json({message:"incorrect password"})
//    }

//     const token=await genToken(user._id)

//     res.cookie("token",token,{
//         httpOnly:true,
//        maxAge:7*24*60*60*1000,
//        sameSite:"strict",
//        secure:false
//     })

//     return res.status(200).json(user)

// } catch (error) {
//        return res.status(500).json({message:`login error ${error}`})
// }
// }

// export const logOut=async (req,res)=>{
//     try {
//         res.clearCookie("token")
//          return res.status(200).json({message:"log out successfully"})
//     } catch (error) {
//          return res.status(500).json({message:`logout error ${error}`})
//     }
// }
        




import genToken from "../config/token.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

// 🟢 SIGN UP
export const signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existEmail = await User.findOne({ email });
    if (existEmail) {
      return res.status(400).json({ message: "Email already exists!" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      password: hashedPassword,
      email,
    });

    const token = await genToken(user._id);

    // ✅ Important for Render + Vercel
    res.cookie("token", token, {
      httpOnly: true,
      secure: true, // 🔒 required for HTTPS on Render
      sameSite: "none", // ✅ allows cookies from Vercel frontend
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json(user);
  } catch (error) {
    console.error("Sign up error:", error);
    return res.status(500).json({ message: `Sign up error: ${error.message}` });
  }
};

// 🟢 LOGIN
export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email does not exist!" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password!" });
    }

    const token = await genToken(user._id);

    // ✅ Same cookie configuration as signup
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json(user);
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: `Login error: ${error.message}` });
  }
};

// 🟢 LOGOUT
export const logOut = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });
    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({ message: `Logout error: ${error.message}` });
  }
};
