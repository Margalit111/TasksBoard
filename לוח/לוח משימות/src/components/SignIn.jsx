
import { useSelector } from "react-redux";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../redux/users";
export const SignIn=()=>{
    let listuser=useSelector(x=>x.u.listUsers)
    const [nameInp, setNameInp] = useState("")
    const [passInp, setPassInp] = useState("")
    const [idInp, setIdInp] = useState("")
    const dispatch = useDispatch()
    const SignInAction = () => {
    let newUser={name:nameInp,code:passInp}
    dispatch(addUser(newUser))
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
                    }}>✍️ Sign In</h2>
                    <input type="text" placeholder="input your name" value={nameInp} onChange={(e)=>setNameInp(e.target.value)} />
                    <input type="password" placeholder="input your password" value={passInp} onChange={(e)=>setPassInp(e.target.value)} />
                    <input type="text" placeholder="input your id" value={idInp} onChange={(e)=>setIdInp(e.target.value)} />
                    <button onClick={SignInAction}>Sign In</button>
                    <h1 className="success-message">you signed in successfully, now log in</h1>
                </div>
            </div>
}
 
