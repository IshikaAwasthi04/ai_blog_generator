//Phase:1,step:1
const express=require("express");
//loads .env variables
//load env variables

require("dotenv").config();
 console.log("API Key:",process.env.GEMINI_API_KEY);
const cors=require("cors");
const connectDB=require("./config/db");
connectDB();
const authRoutes=require("./routes/authRoutes");
const aiRoutes=require("./routes/aiRoutes");

const app=express();

//middleware
app.use(express.json());  //allows backend to read json from frontend
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));            //allows frontend to talk to backend
app.use("/api/auth",authRoutes);
app.use("/api/ai",aiRoutes);
//test route
app.get("/",(req,res)=>{
    res.send("API is running...")
})

const PORT=process.env.PORT ||5000;

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});
