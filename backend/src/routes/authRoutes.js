//phase1:step:5 create routes

const express=require("express");
const {registerUser,loginUser}=require("../controllers/authControllers");   //get only registerUser function 
const protect=require("../middleware/authmiddleware");

const router=express.Router();                //creates a mini route handler

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/me",protect,(req,res)=>{
    res.json({
        message:"User is authenticated",
        user:req.user,
    });
});


module.exports=router;