 import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeuser } from "../redux/users";
export const LogIn=()=>{
    let listuser=useSelector(x=>x.u.listUsers)
    const [nameInp, setNameInp] = useState("")
    const [passInp, setPassInp] = useState("")
    const dispatch = useDispatch()
    const loginAction = () => {
    const userFound=listuser?.find(x=>x.name===nameInp && x.code===passInp)
        if(userFound){
        dispatch(changeuser(userFound.name))
        localStorage.setItem("user", JSON.stringify(userFound))
    }
    else{
        alert("user not found, please try again or sign in")}
    }

            return <div className="page-container">
                <div className="form-container">
                    <h2 style={{ 
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontSize: '42px',
                        marginBottom: '40px',
                        fontFamily: 'Arial, sans-serif'
                    }}>🔑 Log In</h2>
                    <input type="text" placeholder="input your name" value={nameInp} onChange={(e)=>setNameInp(e.target.value)} />
                    <input type="password" placeholder="input your password" value={passInp} onChange={(e)=>setPassInp(e.target.value)} />
                    <button onClick={loginAction}>Log In</button>
                </div>
            </div>
}