import axios from "axios";
import {useState} from "react";
import {useNavigate} from "react-router-dom";
import "./Login.css";
function Register(){
    const navigate=useNavigate();
    const [form,setForm]=useState({
        name:"",
        email:"",
        password:"",
    });
    const handleChange=(e)=>{
        setForm({
            ...form,  //keeps all previous value unchanged
            [e.target.name]:e.target.value,
        });
    };
    const handleSubmit=async()=>{
        try{
            const res=await axios.post(             //wait until backend reponds    using axios to send http req
                "http://127.0.0.1:5000/api/auth/register",   //backend route
                form                                         //data (req for backend)
            );

            alert("User registered successfully");
            

            setForm({
                name:"",
                email:"",
                password:"",
            });
            navigate("/login");

        }
        catch(error){
            if(error.response){
                console.error("Backend error:",error.response.data);
            }
            else if(error.request){
                console.error("No response from server:",error.request);
            }
            else{
            console.error("Error:",error.message);
            }
        alert("Registration failed");
    }
    };

return (
    <div className="container">
        <div className="card">
        <h2>AI Blog Generator</h2>
        <p>Create your account</p>
        <input type="text" placeholder="Name" name="name" value={form.name} onChange={handleChange}/>
        <input type="email" placeholder="Email" name="email" value={form.email} onChange={handleChange}/>
        <input type="password" placeholder="Password" name="password" value={form.password}  onChange={handleChange}/>
        <button  onClick={handleSubmit}>Register</button>
        <p>
            Already have an account?{" "}<span className="link"  onClick={()=>navigate("/login")}>Login</span>
        </p>
        </div>
    </div>
);
}

export default Register;




















// const styles={
//     container:{
//             height:"100vh",
//             display:"flex",
//             justifyContent:"center",
//             alignItems:"center",
//             background:"linear-gradient(135deg,#667eea,#764ba2)",
//     },
//     card:{
//         background:"#fff",
//         padding:"30px",
//         borderRadius:"10px",
//         width:"300px",
//         textAlign:"center",
//         boxShadow:"0 10px 25px rgba(0,0,0,0.2)",
//     },
//     input:{
//         width:"100%",
//         padding:"10px",
//         margin:"10px 0",
//         borderRadius:"5px",
//         border:"1px solid #ccc",
//     },
//     button:{
//         width:"100%",
//         padding:"10px",
//         background:"#667eea",
//         color:"#fff",
//         border:"none",
//         borderRadius:"5px",
//         cursor:"pointer",

//     },
//     link:{
//          color:"#667eea",
//          cursor:"pointer",
//     },
// };
