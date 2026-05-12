import {useState} from "react";
import axios from "axios";

import "./Dashboard.css";
function Dashboard(){
    const[topic,setTopic]=useState("");
    const [blog,setBlog]=useState("");
  const user=JSON.parse(localStorage.getItem("user"));
    const handleGenerate=async()=>{
            try{
                const res=axios.post("http://127.0.0.1:5000/api/ai/generate-blog",{topic});
                setBlog(res.data.content);
            }
            catch(error){
                console.error(error.resonse?.data|| error.message);
                alert("Failed to generate blog");
            }
    };
    return(
         <div className="dashboard">
            <div className="sidebar">
                <h2>{user?.name}</h2>
                <div className="history">
                    <p>Old chat1</p>
                    <p>Old chat2</p>
                </div>

            </div>
            <div className="main">
                <div className="header">
                <h2>AI  Blog generator</h2>
                </div>
                <div className="center">
                    <h2>Get what you want</h2>

            
                <div className="inputBox">
                    <input type="text" placeholder="Write your topic..." value={topic} onChange={(e)=>setTopic(e.target.value)}/>
                    <button onClick={handleGenerate}>Generate</button>
                </div>

                </div>
              <div className="output">
                <p>{blog}</p>
              </div>
            </div>

         </div>
    );
}
export default Dashboard;