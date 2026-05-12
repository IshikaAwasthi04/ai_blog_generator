//phase1:step:4--Register users
const jwt=require("jsonwebtoken");
const User=require("../models/User");
const bcrypt=require("bcrypt");

//register user
const registerUser=async(req,res)=>{
    try{
        const {name,email,password}=req.body;
      if(!name || !email ||!password){
        return res.status(400).json({message:"All fields required"});
      }
        //check if user exists
        const userExists=await User.findOne({email});
        if(userExists){
            return res.status(400).json({message:"User already exists"});
        }
        //hash password
        const hashedPassword=await bcrypt.hash(password,10);  //10 ,salt rounds(complexity),10  is standard
        //create user
        const user=await User.create({
            name,
            email,
            password:hashedPassword
        });
      res.status(201).json({
        message:"User registered successfully",
        userId:user._id
      });

    }
    catch(error){
        res.status(500).json({error:error.message});
    }
};

//LOGIN user
const loginUser=async(req,res)=>{
          try{
            const{email,password}=req.body;

            const user=await User.findOne({email});
            if(!user){
               return res.status(400).json({mesaage:"Invalid  credentials"});
            }
            const isMatch=await bcrypt.compare(password,user.password); //cannot use password==user.password as one is plain one is hashed
             if(!isMatch){
                return res.status(400).json({message:"Invalid password"});
             }

             //Generate token
             const token=jwt.sign(            //creates token
                {id:user._id},                 //data inside token
                process.env.JWT_SECRET,         //secret key 
                {expiresIn:"7d"}
            
             );

             //Send Response
             res.json({
                token:token,
                  user:{
                    name:user.name,
                    email:user.email,
                  },
                });
          }
          catch(error){
            res.status.send(500).json({error:error.message});
          }
};


module.exports={registerUser,loginUser};