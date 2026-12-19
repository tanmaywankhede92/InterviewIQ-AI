const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const path =require("path")

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")

/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

app.get("/health",(req,res)=>{
    res.status(200).json({status:"Healthly"})
})

/* Serve frontend in production */
if (process.env.NODE_ENV ==="production"){

    const frontendPath = path.join(__dirname,"../public")

    app.use(express.static(frontendPath))

    app.get(/.*/,(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
})
}





module.exports = app