
import { useSelector } from "react-redux";

export const TaskList = () => {
    let listTasks = useSelector(x => x.t.tasks); 
let currentUser = useSelector(x => x.u.cur);
    return (
        <div className="page-container">
            <h2 style={{ 
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: '42px',
                marginBottom: '40px',
                fontFamily: 'Arial, sans-serif',
                textAlign: 'center',
                fontWeight: '600'
            }}>📋 Task List For {typeof currentUser === 'object' ? currentUser.name : currentUser}</h2>
            {listTasks && listTasks.map(x => (
            currentUser?.id==x.id ?(
    
                <div 
                    key={x.code} 
                    className="task-card"
                    style={{ 
                        backgroundColor: x.color,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        padding: '25px',
                        margin: '18px 0'
                    }}
                >
                    <span style={{ fontWeight: "bold", fontSize: '22px', color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>{x.adj}</span>
        <span style={{ color: 'white', fontSize: '18px', fontWeight: '500' }}>📅 {x.date}</span>
        
        <small style={{ color: 'rgba(255,255,255,0.8)', fontSize: '16px' }}>#{x.code}</small>
                </div>) : null
            ))}
        </div>
    );
};