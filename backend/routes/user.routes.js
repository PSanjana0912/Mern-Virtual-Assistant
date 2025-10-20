// import express from "express"
// import { askToAssistant, getCurrentUser, updateAssistant } from "../controllers/user.controllers.js"
// import isAuth from "../middlewares/isAuth.js"
// import upload from "../middlewares/multer.js"
// import { verifyToken } from "../middlewares/verifyToken.js"

// const userRouter=express.Router()

// userRouter.get("/current",verifyToken,isAuth,getCurrentUser)
// userRouter.post("/update",isAuth,upload.single("assistantImage"),updateAssistant)
// userRouter.post("/asktoassistant",verifyToken,isAuth,askToAssistant)

// export default userRouter






import express from "express";
import { askToAssistant, getCurrentUser, updateAssistant } from "../controllers/user.controllers.js";
import { verifyToken } from "../middlewares/verifyToken.js";
import upload from "../middlewares/multer.js";

const userRouter = express.Router();

// ✅ Only verifyToken middleware
userRouter.get("/current", verifyToken, getCurrentUser);
userRouter.post("/update", verifyToken, upload.single("assistantImage"), updateAssistant);
userRouter.post("/asktoassistant", verifyToken, askToAssistant);

export default userRouter;
