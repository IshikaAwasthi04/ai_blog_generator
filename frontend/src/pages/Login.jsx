import {useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from"axios";
import "./Login.css";

function Login(){
    const [form,setForm]=useState({
        email:"",
        password:"",
    });
    const navigate=useNavigate();
    const handleSubmit=async()=>{
             try{
                const res=await axios.post(
                   "http://127.0.0.1:5000/api/auth/login",form);
                
                   console.log(res.data);
                alert("User loggedin successfully");
                localStorage.setItem("token",res.data.token);
                localStorage.setItem("user",JSON.stringify(res.data.user));

                navigate("/dashboard");
            //      setForm({
            //     email:"",
            //     password:"",
            // });

             }
             catch(error){
                console.error(error.response?.data|| error.message);
                alert(error.response?.data?.message||"Login failed");
             }
    };

    return(
        <div className="container">
            <div className="card">
                <h2>Login</h2>
                <input type="email" name="email" value={form.email} placeholder="Email" onChange={(e)=>
                    setForm({...form,email:e.target.value})}/>

                    <input type="password" name="password" value={form.password} placeholder="password" onChange={(e)=>
                        setForm({...form,password:e.target.value})
                    }/>
                <button onClick={handleSubmit} >Login</button>
               
            </div>
        </div>
    );
}
export default Login;