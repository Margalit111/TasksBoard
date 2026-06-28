
import { useState } from "react"; 
import { useDispatch, useSelector } from "react-redux"; 
import { addTask } from "../redux/tasks";
export const AddTask=()=>{
    let listTasks=useSelector(x=>x.t.tasks)
    const dispatch = useDispatch()
    const allTypes=useSelector(y=>y.ty.typesTasks)
    const[selectedObj,setSelectedObj]=useState({})
    const [adjType, setAdjType] = useState("")
    const [dateInp, setDateInp] = useState("")
    let currentUser = useSelector(x => x.u.cur);
    
    const AddTaskAction = () => {
        let newTask={code:listTasks.length+1,adj:adjType,kindCode:selectedObj.kindCode,color:selectedObj.color,id:currentUser?.id,date:dateInp}
        if(!adjType || !selectedObj.kindCode || !dateInp) {
            alert("Please fill in all fields before adding a task.");
            return;
        }
        dispatch(addTask(newTask))
        alert("your task added successfully")
    }

    const inputStyle = {
        width: '100%',
        padding: '16px 20px',
        fontSize: '18px',
        border: '3px solid #667eea',
        borderRadius: '25px',
        background: 'white',
        color: '#282c34',
        fontFamily: 'Arial, sans-serif',
        boxSizing: 'border-box',
        transition: 'all 0.3s'
    };

    return <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: 'calc(100vh - 100px)',
        padding: '40px 20px'
    }}>
        <div style={{ width: '100%', maxWidth: '600px' }}>
            <div className="form-container">
            <h2 style={{ 
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: '42px',
                marginBottom: '40px',
                fontFamily: 'Arial, sans-serif'
            }}>✨ Add New Task</h2>
            <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', textAlign: 'left', color: '#667eea', fontWeight: 'bold', fontSize: '22px', marginBottom: '12px', fontFamily: 'Arial, sans-serif' }}>📝 Task Description</label>
                <input type="text" value={adjType} placeholder="What is your task?" onChange={(e)=>setAdjType(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', textAlign: 'left', color: '#667eea', fontWeight: 'bold', fontSize: '22px', marginBottom: '12px', fontFamily: 'Arial, sans-serif' }}>🏷️ Category</label>
                <select onChange={(e) => setSelectedObj(allTypes.find(x => x.kindCode == e.target.value))} style={{...inputStyle, cursor: 'pointer'}}>
                    <option value="">Select Category</option>
                    {allTypes.map(x => <option key={x.kindCode} value={x.kindCode}>{x.kindType}</option>)}
                </select>
            </div>
            <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', textAlign: 'left', color: '#667eea', fontWeight: 'bold', fontSize: '22px', marginBottom: '12px', fontFamily: 'Arial, sans-serif' }}>📅 Date</label>
                <input type="date" placeholder="input the date" value={dateInp} onChange={(e)=>setDateInp(e.target.value)} style={inputStyle} />
            </div>
            <button onClick={AddTaskAction} style={{
                width: '100%',
                padding: '16px 20px',
                fontSize: '18px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontFamily: 'Arial, sans-serif',
                boxShadow: '0 5px 20px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s'
            }}>✅ Add Task</button>
        </div>
        </div>
    </div>
}