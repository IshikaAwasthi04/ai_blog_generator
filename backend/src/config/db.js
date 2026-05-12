//Phase1:step2:connect database

const mongoose=require("mongoose");

const connectDB=async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);   //connect backend-> MongoDB  ,process.env.MONGO_URI keeps DB URL secure
        console.log("MongoDB connected"); 
        console.log("MONGO_URI:", process.env.MONGO_URI);
    }
    catch(error){
        console.error(error);
        process.exit(1);         //Stops server if DB fails
    }
};
module.exports=connectDB;