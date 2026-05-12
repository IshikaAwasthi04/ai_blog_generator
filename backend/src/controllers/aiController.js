const axios=require("axios");
const {generateBlogContent}=require("../services/geminiService");

const generateBlog=async(req,res)=>{
     try{
        const {topic}=req.body;
        
        if(!topic){
            return res.status(400).json({
                message:"topic is required"
            });
        }

        const content=await generateBlogContent(topic);
        if(!content){
            return res.status(500).json({
                success:false,
                error:"No content generated",
            });
        }
        
        res.json({
            success:true,
            content,
        });
        
     }
     catch(error){
        console.error("Controller error:", error.message);

        res.status(500).json({
            success:false,
            error:error.message,
        });  
}
};
module.exports={generateBlog};