import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
dotenv.config()
import cors from "cors"
import userRoute from "./routes/user.route.js";

let port = process.env.PORT || 6000;
let app = express();

app.use(express.json())
app.use(cookieParser())
app.use(cors({ 
    origin: "http://localhost:5173",
    credentials: true
}))

app.use("/api/auth", authRouter)
app.use("/api/user",userRoute)

// app.get("/",(res,req)=>{
//     res.setEncoding("hello")
// })


app.listen(port, () => {
    connectDB()
    console.log("server started")
})
