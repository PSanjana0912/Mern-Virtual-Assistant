// import express from "express"
// import dotenv from "dotenv"
// dotenv.config()
// import connectDb from "./config/db.js"
// import authRouter from "./routes/auth.routes.js"
// import cors from "cors"
// import cookieParser from "cookie-parser"
// import userRouter from "./routes/user.routes.js"
// import geminiResponse from "./gemini.js"


// const app=express()
// app.use(cors({
//   origin: ["https://mern-virtual-assistant-coral.vercel.app"],
//   credentials: true,
// }));
// const port=process.env.PORT || 5000
// app.use(express.json())
// app.use(cookieParser())
// app.use("/api/auth",authRouter)
// app.use("/api/user",userRouter)

// app.listen(port,()=>{
//     connectDb()
//     console.log("server started")
// })




import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./routes/user.routes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Must come before routes
app.use(
  cors({
    origin: [
      "https://mern-virtual-assistant-coral.vercel.app", // your Vercel frontend
      "http://localhost:5173", // allow local dev testing
    ],
    credentials: true, // allow cookies
  })
);

app.use(express.json());
app.use(cookieParser());

// Basic root route (avoid "Cannot GET /")
app.get("/", (req, res) => {
  res.send(" Backend is running successfully!");
});

// Routers
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

app.listen(port, async () => {
  await connectDb();
  console.log(` Server started on port ${port}`);
});
